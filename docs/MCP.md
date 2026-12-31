# MCP server

`tools/mcp-server.mjs` exposes the deterministic parts of not-just-x to any MCP client. It has no dependencies and speaks newline-delimited JSON-RPC 2.0 over standard input and output. It never edits files and never uses the network.

## Tools

| Tool | Input | Returns |
|---|---|---|
| `score_text` | `text`, optional `mode` or `preset`, optional `lang`, optional `only` and `skip` rule selectors | Slop score 0-100, findings with reasons, `ruleHits` frequencies, word and language info |
| `check_edit` | `before`, `after`, optional `mode` or `preset`, optional `lang`, optional `only` and `skip` rule selectors | Before/after scores and findings, `ruleHits`, new patterns, fact diff |
| `facts_diff` | `before`, `after` | Numbers, dates, names, quotes, links, citations, qualifiers, bounds, duties and hedges that changed |
| `voice_profile` | `samples` array, optional `draft` | Voice measurements and differences against the draft |
| `paper_check` | `text` | Offline citation, p-value, percentage and abstract checks |
| `route_text` | `text`, optional `draft`, optional `top` | Suggested domain core and sub-medium, scores, margin, `needsReview`, `checkOnly` and `registerOnly` flags |

Allowed modes: `general`, `content`, `product`, `career`, `academic`, `code`, `ux`, `docs`, `prompt`, `data`, `education`, `formal`.

Allowed languages for `score_text` and `check_edit`: `en`, `id`, `zh`, `ja`, `ko` and `fr` (`ja`, `ko` and `fr` are beta); when `lang` is omitted the language is detected. Allowed presets: `caption`, `email`, `listing`, `landing`, `cv`, `paper`, `code-comment`, `ux`, `docs`, `prompt`, `data`, `education`, `formal`; a preset picks a mode, so send either `mode` or `preset`. Rule selectors follow [RULES.md](RULES.md): exact ids or trailing `*` prefixes in `only` and `skip`.

## Configure a client

Example MCP client configuration. Use the absolute path to `tools/mcp-server.mjs` on your machine.

```json
{
  "mcpServers": {
    "not-just-x": {
      "command": "node",
      "args": ["/absolute/path/to/not-just-x/tools/mcp-server.mjs"]
    }
  }
}
```

## Try it without a client

```
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05"}}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"score_text","arguments":{"text":"It's not just a shop, it's a movement."}}}
```

On PowerShell:

```
@'
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05"}}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
'@ | node tools/mcp-server.mjs
```

## Design notes

- `tools/list` describes each tool with a JSON Schema input object.
- Bad tool arguments return JSON-RPC error `-32602`; execution failures return an MCP tool result with `isError: true`.
- Notifications such as `notifications/initialized` get no response.
- The text scoring uses the same `slop.mjs`, `facts.mjs`, `voice.mjs` and `paper.mjs` functions as the CLI and the skill.
