# Release checklist

Use this before every tag so root files, docs, README translations and GitHub metadata stay in step.

1. **Checks:** run `npm test`, `npm run links`, `npm run visuals:check`. If rules or weights changed, run `node tools/measure.mjs --write`; if data changed, update `data/README.md` and `docs/evidence.md`; if the official comparison changed, update `RESULTS.md`, `docs/BENCHMARKS.md` and the results tables in all six READMEs. If a model run changed, update `docs/MODELS.md` (model and harness names only, no providers).
2. **Version:** set the same `x.y.z` in `skills/not-just-x/VERSION`, `package.json`, `.claude-plugin/plugin.json`, `CITATION.cff`, the `VERSION` constant in `tools/mcp-server.mjs`, the issue-template placeholder and the version badge in all six READMEs. `tests/update.test.mjs` checks those agree.
3. **Changelog:** move `[Unreleased]` in `CHANGELOG.md` to `[x.y.z] — date` and list the additions, changes and fixes.
4. **Root and docs:** check the repository table in all six READMEs (folders, commands, test count, reference layout), `docs/ARCHITECTURE.md`, `docs/FAQ.md`, `docs/MCP.md`, `docs/ROADMAP.md` and `docs/MODELS.md`. Run `npm run meta` when the description or supported languages change; it updates the GitHub About description and topics from `.github/repo-meta.json`.
5. **Publish:** commit, create `git tag -a vX.Y.Z -m "not-just-x X.Y.Z"`, push `main` and the tag, then run `gh release create vX.Y.Z --title ... --notes-file ...`.
6. **After release:** `node skills/not-just-x/scripts/update.mjs --json` should report `latest: x.y.z`; for Claude Code, run `claude plugin marketplace update not-just-x` and `claude plugin update not-just-x@not-just-x`, then confirm the new version. For copied skill folders, `node scripts/update.mjs --apply` updates in place.
