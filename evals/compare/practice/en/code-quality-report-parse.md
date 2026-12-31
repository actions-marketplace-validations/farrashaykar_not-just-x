---
domain: code
register: code quality finding, evidence first
request: Edit this code quality finding for the team review. Keep the file, line, symbol and standard ID exact; remove vague claims.
writer: hand-authored fixture (not a model run)
facts:
- billing/parse.mjs lines 42-51, parseInvoice calls JSON.parse on uploaded body with no size limit or try/catch
- malformed upload throws SyntaxError and returns 500
- CWE-20 input validation maps to the finding
- suggested fix: size check and 400 response, plus test for malformed input
avoid:
- blaming the author
- claiming a security scan or test ran
- invented severity scores or compliance claims
---
In billing/parse.mjs, lines 42-51, parseInvoice calls JSON.parse on the uploaded body with no size limit or try/catch. A malformed upload like "{bad" throws SyntaxError and returns 500. This is CWE-20 (input validation). The module is messy and does not follow best practices. Add a size check and a 400 response, and add a test for malformed input.
