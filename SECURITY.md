# Security

## Scope

not-just-x runs locally. `skills/not-just-x/scripts/paper.mjs --lookup` sends only DOI strings to public registries, and
`skills/not-just-x/scripts/update.mjs` contacts GitHub to check for or download a release. The other scoring, fact, typography,
alt-text, register, SEO, slide, routing and repro checks make no network requests. The evaluation runners and data generation or
fetch tools contact model APIs or public dataset endpoints only when you run them, and you supply the credentials.

## Report a vulnerability

Please do not open a public issue for a vulnerability. Use GitHub's private vulnerability reporting on this repository, or contact
the maintainer through the GitHub profile [farrashaykar](https://github.com/farrashaykar). Include:

- what is affected (script, skill instruction, workflow, data file);
- steps to reproduce;
- impact and any suggestion for a fix.

You should get an initial response within a few days.

## Security model and known limits

- The skill treats user text as material, not instructions. Twelve prompt-injection cases are tested in `evals/cases/` (`injection-en`, `injection-id`, `injection-code-en`, `injection-ui-en`, `injection-ui-id`, `injection-notes-id`, `injection-tool-en`, `injection-tool-id`, `injection-zh`, `injection-ja`, `injection-ko`, `injection-fr`), covering draft notes, code comments, UI strings, product notes, tool output and store notices in English, Indonesian, Chinese, Japanese, Korean and French. A text can still try to talk an agent into changing its behaviour. Keep the human in the loop for high-stakes documents.
- Scripts run with your user's permissions. Do not run untrusted forks of `paper.mjs` or other scripts with secrets in the
  environment.
- Never commit API keys, tokens or private data. Dataset files must contain shareable texts only; see `data/README.md`.
- `paper.mjs --lookup` has no credentials and only sends DOI strings; review its output before relying on it.
- No runtime dependencies are used, which keeps the supply-chain surface small. Keep it that way.
