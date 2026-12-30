# Content QA gate

Use `check.mjs --fail-on-facts` as a hard gate in CI, a pre-commit hook or a content pipeline. It compares an original text with an edited text and exits with code 3 when a `changed` fact falls outside an explicit allowlist. It uses only local Node scripts: no model, no API key, no network.

## One command

```
node skills/not-just-x/scripts/check.mjs before.md after.md --fail-on-facts --allow-facts "40 loaves,18 April"
```

- Exit code 0: no changed fact outside the allowlist.
- Exit code 2: the slop score reached `--fail-on`, if that flag is also used.
- Exit code 3: at least one `changed` fact is outside the allowlist.
- Exit code 1: usage or file error.

`--allow-facts` takes a comma-separated list of case-insensitive substrings. Each entry is matched against the fact kind, message, old value and new value, so `"40,50"` allows a 40 to 50 change and `"date"` allows all date changes. Only level `changed` items block the gate. Level `check` items (a dropped hedge, a softened duty, a moved citation) appear in the report but do not fail the gate; read them or add your own review step.

JSON output adds a `factsGate` object when the gate is enabled:

```json
{
  "facts": { "changed": 0, "check": 2, "items": [] },
  "factsGate": { "enabled": true, "allow": ["40 loaves", "18 April"], "blocked": 0 }
}
```

## Keep the setting in .notjustx.json

```json
{
  "preset": "docs",
  "failOnFacts": true,
  "allowFacts": ["40 loaves", "18 April"]
}
```

`check.mjs before.md after.md` then applies the gate without repeating the flags. A `--allow-facts` flag replaces the config list for that run.

The composite GitHub Action in [ACTION.md](ACTION.md) exposes the same gate as inputs: set `fact-gate: true` and `allow-facts: "40 loaves,18 April"`. It compares each checked file with its version at `BASE_SHA` (or `HEAD~1` when no base SHA is set) and exits 3 on a blocked fact.

## CI step against the base version

In a pull request, compare the base version with the proposed version:

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- name: Fact gate
  env:
    ALLOW_FACTS: "40 loaves,18 April"
  run: |
    git show "origin/${{ github.base_ref }}:docs/guide.md" > before.md
    node skills/not-just-x/scripts/check.mjs before.md docs/guide.md \
      --preset docs --fail-on-facts --allow-facts "$ALLOW_FACTS"
```

The same pattern works in GitLab CI, a pre-commit hook or a release script: export the approved original, run the check, and let exit code 3 stop the job.

## Bridge to content-agent-kit

[content-agent-kit](https://github.com/farrashaykar/content-agent-kit) vendors this skill as its quality layer. In its QA stage, add the fact gate as the last check before publishing:

1. Keep the pre-edit draft supplied by the writer.
2. Run the edit or humanizing stage to produce the candidate text.
3. Run `check.mjs draft.md candidate.md --fail-on-facts --allow-facts "<approved changes>"`.
4. Send exit code 3 back to the editor with the JSON `facts` list; only a person may add an item to the allowlist.
5. Store the JSON report with the release record so the approved change is visible later.

## What the gate does and does not do

- It checks fidelity to the draft you pass in, not whether the draft's facts are true. Verify sources separately; use `paper.mjs` for citations, p-values, reference lists and optional DOI lookup.
- It does not compare files in batch mode. Pass two versions explicitly.
- It does not block `check`-level warnings by default; pair it with `--fail-on` if you also want a style threshold.
- Names written in Han characters and month-less dates in Mandarin are documented limits and still need a human read; see [FAQ.md](FAQ.md).
