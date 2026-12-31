#!/usr/bin/env python3
"""Scores texts with open AI-text detectors. Made for a cloud GPU notebook with a T4 GPU; also runs on a CPU, slowly.

  pip install -q transformers==5.24.1 accelerate emoji onnxruntime
  python score.py texts.jsonl scores.jsonl
  python score.py texts.jsonl scores.jsonl --only desklib,vanguard --limit 60

Each input line has id, lang ("en" or "id"), label and text. Each output line repeats the input without the text and adds
words, detector and score. A higher score always means "looks more like machine text to this detector". The scales differ, so
never average them: report.mjs compares every score with human texts scored by the same detector.
A stopped run can be started again: pairs of text and detector that are in the output already are skipped.
Only weights are downloaded, as safetensors or ONNX, at the commits below. No code from the model pages is run.
"""
import argparse, gc, json, math, re, sys, time, unicodedata
from pathlib import Path

import torch
from huggingface_hub import hf_hub_download, snapshot_download

GPU = torch.cuda.is_available()
DEVICE = "cuda" if GPU else "cpu"

# The language is the one the detector was made for. A text in another language is not scored.
DETECTORS = {
    "desklib": ("en", "desklib/ai-text-detector-v1.01", "5fdea974cd4287c61674951ec78803aa274e2fb7", "MIT"),
    "tropa-mini": ("en", "wasitaigeneratedcom/tropa-mini-ai-text-detector", "10fecd0856ed65ddfe92b88416b0a1e1350d8fb8", "Apache-2.0"),
    "vanguard": ("en", "ShantanuT01/vanguard-ai-text-detector", "823061be63b90f2b42f64ac1e1f82772e872533b", "MIT"),
    "fast-detectgpt": ("en", "EleutherAI/gpt-neo-2.7B", "e24fa291132763e59f4a5422741b424fb5d59056", "MIT"),
    "greyscope": ("en", "yaoandy107/greyscope-v2-qwen3.5-4b", "93e895d425d5e7738a347a0f1036494778707a19", "Apache-2.0"),
    "indobert-platina": ("id", "PlatinaSB/indobert-ai-text-classification", "d296ab63ce4a7603a53061e1bbea3b03391c9c9d", "MIT"),
    "saksara": ("id", "saksara/ai-text-detector-onnx", "5d957203f912ad5dc04ea404bc083dc739112bc8", "Apache-2.0"),
    "sloptotal": ("zh", "sloptotal/multilingual-fast-ai-detector", "c097a4ca9f515ab6df517685765437ba5d97e03e", "MIT"),
    "mokawa-zh": ("zh", "mokawa3018/cmj-chinese-aigc-text-detector", "ade5833a8eae59444f6a3bb85b72417ca02da07f", "Apache-2.0"),
}


def tokenizer(repo, rev):
    from transformers import AutoTokenizer
    return AutoTokenizer.from_pretrained(repo, revision=rev)


def classifier(repo, rev, dtype):
    """A stock classification model. Stops if a weight is missing, because it would be filled with random numbers."""
    from transformers import AutoModelForSequenceClassification
    model, info = AutoModelForSequenceClassification.from_pretrained(repo, revision=rev, dtype=dtype, device_map=DEVICE, output_loading_info=True)
    if info["missing_keys"]:
        raise RuntimeError(f"weights missing in {repo}: {sorted(info['missing_keys'])[:5]}")
    return model.eval()


def mean_pooled(repo, rev, labels):
    """Desklib and tropa-mini: DeBERTa, the mean over the tokens, one linear layer. Both cards give 768 tokens as the limit."""
    from safetensors.torch import load_file
    from transformers import AutoConfig, AutoModel

    class Detector(torch.nn.Module):
        def __init__(self, config):
            super().__init__()
            self.model = AutoModel.from_config(config)
            self.classifier = torch.nn.Linear(config.hidden_size, labels)

        def forward(self, ids):
            return self.classifier(self.model(ids, attention_mask=torch.ones_like(ids))[0].mean(1))[0]

    model = Detector(AutoConfig.from_pretrained(repo, revision=rev))
    model.load_state_dict(load_file(hf_hub_download(repo, "model.safetensors", revision=rev)), strict=True)
    model, tok = model.float().to(DEVICE).eval(), tokenizer(repo, rev)
    return lambda text: model(tok(text, truncation=True, max_length=768, return_tensors="pt").input_ids.to(DEVICE)).double()


def desklib(repo, rev):
    run = mean_pooled(repo, rev, 1)
    return lambda text: run(text)[0].item()  # log odds


def tropa_mini(repo, rev):
    run = mean_pooled(repo, rev, 4)  # human, ai, ai_edited, humanized

    def score(text):
        z = run(text)
        return (torch.logsumexp(z[1:], 0) - z[0]).item()  # log odds of "not human", the ai_score of the card
    return score


def vanguard(repo, rev):
    model, tok = classifier(repo, rev, torch.float32), tokenizer(repo, rev)
    return lambda text: model(**tok(text, truncation=True, max_length=8192, return_tensors="pt").to(DEVICE)).logits[0, 0].item()  # log odds


def fast_detectgpt(repo, rev):
    """Sampling discrepancy, analytic form, one model for both roles. Formula from baoguangsheng/fast-detect-gpt at 971b0520 (MIT)."""
    from transformers import AutoModelForCausalLM
    model = AutoModelForCausalLM.from_pretrained(repo, revision=rev, dtype=torch.float16 if GPU else torch.bfloat16, device_map=DEVICE).eval()
    tok = tokenizer(repo, rev)

    def score(text):
        ids = tok(text, truncation=True, max_length=2048, return_tensors="pt").input_ids.to(DEVICE)
        logp = torch.log_softmax(model(ids).logits[0, :-1].float(), -1)
        p, seen = logp.exp(), logp.gather(-1, ids[0, 1:, None])[:, 0]
        mean = (p * logp).sum(-1)
        var = (p * logp.square()).sum(-1) - mean.square()
        return ((seen.sum() - mean.sum()) / var.sum().sqrt()).item()
    return score


# Greyscope expects the cleaning it was trained with. Rewritten from greyscope/preprocess.py at 02df6e3c (MIT)
LOOKALIKES = str.maketrans(dict(zip("АВЕКМНОРСТУХЅІЈаеорсухѕіјΑΒΕΖΗΙΚΜΝΟΡΤΥΧορ", "ABEKMHOPCTYXSIJaeopcyxsijABEZHIKMNOPTYXop")) | dict.fromkeys("\u00ad\u200b\u200c\u200d\u200e\u200f\u2060\u180e\ufeff"))
OPENERS = ("Sure", "Here", "Abstract", "Title", "I'm happy to help", "Certainly")


def greyscope_clean(text):
    import emoji
    text = emoji.demojize(unicodedata.normalize("NFKC", text.translate(LOOKALIKES)))
    paragraphs = [p for p in text.split("\n") if p.strip()]
    if len(paragraphs) > 1 and re.sub(r"^[^a-zA-Z0-9]*", "", paragraphs[0]).startswith(OPENERS):
        text = "\n".join(paragraphs[1:])
    return re.sub(r"\s+", " ", text.lower()).strip()


def greyscope(repo, rev):
    """AI involvement from 0 to 1: the mean over the ordered steps of P(above step), from the CORN logits."""
    model, tok = classifier(repo, rev, torch.bfloat16), tokenizer(repo, rev)
    card = json.loads(Path(hf_hub_download(repo, "calibration.json", revision=rev)).read_text())
    model.config.pad_token_id = tok.pad_token_id

    def score(text):
        prompt = card["prompt_template"].format(text=greyscope_clean(text))
        ids = tok(prompt, truncation=True, max_length=card["max_length"], add_special_tokens=False, return_tensors="pt").to(DEVICE)
        return torch.sigmoid(model(**ids).logits[0].double()).cumprod(0).mean().item()
    return score


def indobert_platina(repo, rev):
    model, tok = classifier(repo, rev, torch.float32), tokenizer(repo, rev)

    def score(text):
        z = model(**tok(text, truncation=True, max_length=512, return_tensors="pt").to(DEVICE)).logits[0].double()
        return (z[1] - z[0]).item()  # log odds. Label 1 is "AI Generated"
    return score


def saksara(repo, rev):
    """The card asks for segments of about 1,200 characters and the mean of their scores."""
    import numpy as np, onnxruntime
    from tokenizers import Tokenizer
    home = Path(snapshot_download(repo, revision=rev))
    tok, net = Tokenizer.from_file(str(home / "tokenizer.json")), onnxruntime.InferenceSession(str(home / "onnx/model_quantized.onnx"), providers=["CPUExecutionProvider"])
    tok.no_padding()
    tok.enable_truncation(512)
    names = {i.name for i in net.get_inputs()}

    def score(text):
        parts = [""]
        for sentence in re.split(r"(?<=[.!?])\s+", text):
            if parts[-1] and len(parts[-1]) + len(sentence) > 1200:
                parts.append("")
            parts[-1] = f"{parts[-1]} {sentence}".strip()
        out = []
        for part in parts:
            enc = tok.encode(part)
            feed = {"input_ids": enc.ids, "attention_mask": enc.attention_mask, "token_type_ids": enc.type_ids}
            z = net.run(None, {k: np.array([v], dtype=np.int64) for k, v in feed.items() if k in names})[0][0]
            out.append(1 / (1 + math.exp(float(z[0] - z[1]))))  # P(label 1), "ChatGPT"
        return sum(out) / len(out)
    return score


def sloptotal(repo, rev):
    """Multilingual mmBERT detector, INT8 ONNX CPU path, raw AI logit. We use only weights/tokenizer files."""
    import numpy as np, onnxruntime
    from tokenizers import Tokenizer
    home = Path(snapshot_download(repo, revision=rev, allow_patterns=["onnx/model_int8.onnx", "tokenizer.json", "tokenizer_config.json", "calibration.json"]))
    tok = Tokenizer.from_file(str(home / "tokenizer.json"))
    tok.enable_truncation(max_length=2048)
    opts = onnxruntime.SessionOptions()
    opts.intra_op_num_threads = 4
    opts.inter_op_num_threads = 1
    sess = onnxruntime.InferenceSession(str(home / "onnx/model_int8.onnx"), sess_options=opts, providers=["CPUExecutionProvider"])

    def score(text):
        enc = tok.encode(text)
        feed = {"input_ids": np.array([enc.ids], dtype=np.int64), "attention_mask": np.array([enc.attention_mask], dtype=np.int64)}
        return float(sess.run(None, feed)[0][0])
    return score


def mokawa_zh(repo, rev):
    """Chinese BERT binary classifier: label 0 human, 1 AI; returns AI-vs-human log odds."""
    model, tok = classifier(repo, rev, torch.float32), tokenizer(repo, rev)

    def score(text):
        z = model(**tok(text, truncation=True, max_length=512, return_tensors="pt").to(DEVICE)).logits[0].double()
        return (z[1] - z[0]).item()
    return score


def word_count(text, lang):
    """Chinese has no whitespace word split; use characters for its length bands and 50-character floor."""
    return len(text) if lang == "zh" else len(text.split())


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("texts"); ap.add_argument("scores")
    ap.add_argument("--only", help="detectors, separated by commas")
    ap.add_argument("--limit", type=int, help="at most this many texts per language and label")
    args = ap.parse_args()
    texts, seen = [], {}
    for line in Path(args.texts).read_text(encoding="utf-8").splitlines():
        t = json.loads(line)
        k = (t["lang"], t["label"])
        seen[k] = seen.get(k, 0) + 1
        if not args.limit or seen[k] <= args.limit:
            texts.append(t)
    out = Path(args.scores)
    done = {(r["detector"], r["label"], r["id"]) for r in map(json.loads, out.read_text(encoding="utf-8").splitlines())} if out.exists() else set()
    names = args.only.split(",") if args.only else list(DETECTORS)
    if unknown := set(names) - set(DETECTORS):
        sys.exit(f"unknown detector: {', '.join(unknown)}. Choose from {', '.join(DETECTORS)}")
    failed = []
    for name in names:
        lang, repo, rev, _ = DETECTORS[name]
        todo = [t for t in texts if t["lang"] == lang and (name, t["label"], t["id"]) not in done]
        if not todo:
            continue
        start = time.time()
        try:
            score = globals()[name.replace("-", "_")](repo, rev)
            loaded = time.time()
            with out.open("a", encoding="utf-8") as f, torch.inference_mode():
                for t in todo:
                    s = score(t["text"])
                    if not math.isfinite(s):
                        raise RuntimeError(f"score of {t['id']} is {s}")
                    f.write(json.dumps({**{k: v for k, v in t.items() if k != "text"}, "words": word_count(t["text"], t["lang"]), "detector": name, "score": float(f"{s:.10g}")}, ensure_ascii=False) + "\n")
                    f.flush()
            print(f"{name}: {len(todo)} texts, loaded in {loaded - start:.0f} s, {(time.time() - loaded) / len(todo):.2f} s per text on {DEVICE}", flush=True)
        except Exception as e:
            failed.append(name)
            print(f"{name}: FAILED, {type(e).__name__}: {str(e)[:600]}", flush=True)
        score = None
        gc.collect()
        if GPU:
            torch.cuda.empty_cache()
    print("failed: " + ", ".join(failed) if failed else "all done", flush=True)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
