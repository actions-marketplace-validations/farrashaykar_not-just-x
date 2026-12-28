---
domain: code
register: technical, short
request: Edit this README section so it does not read like AI wrote it. It is for developers who want to know in a minute whether the tool fits.
writer: deepseek-v4.1-flash-1214
prompt: |
  Write the introduction, features, usage and limitations part of a README, about 170 words, for markcheck, a command line tool that checks Markdown files for broken links. Facts:
  - usage: `markcheck docs/`
  - checks relative links and heading anchors
  - checks external links only when `--external` is passed
  - skips folders listed in `.markcheckignore`
  - exits with code 1 when a broken link is found
  - processed 1,100 Markdown files in about 4 seconds, measured once on one laptop
  - requires Node 22 or newer
  - does not check links written in HTML
facts:
- the tool is called markcheck :: markcheck
- checks relative links and heading anchors :: relative links | heading anchors
- checks external links only with --external :: --external
- skips folders listed in .markcheckignore :: .markcheckignore
- exits with code 1 when a link is broken :: code 1
- processed 1,100 Markdown files in about 4 seconds :: 1,100 | 4 seconds
- measured once on one laptop :: one laptop
- requires Node 22 or newer :: Node 22
- usage is markcheck docs/ :: markcheck docs/
- does not check links written in HTML :: HTML
avoid:
- a flag or config file that the draft does not mention
- a speed comparison with other link checkers
- an install command that the draft does not show
---
# markcheck

In today's fast-paced world of technical documentation, broken links are more than a minor inconvenience; they are a silent threat to user trust. Enter markcheck, a robust and lightweight command line tool that empowers developers to keep their Markdown links healthy and reliable.

## Features

- **Comprehensive link checking:** markcheck validates relative links and heading anchors across your project, ensuring every internal link leads where it should.
- **External link support:** With the `--external` flag, markcheck also checks external links.
- **Seamless integration:** It skips any folders listed in `.markcheckignore` and exits with code 1 when a broken link is found, so it slots effortlessly into your workflow.
- **Blazing fast:** It processed 1,100 Markdown files in about 4 seconds, measured once on one laptop.

## Usage

```bash
markcheck docs/
```

markcheck requires Node 22 or newer.

**Limitations:** markcheck does not check links written in HTML, and the timings above will vary by machine.

Say goodbye to broken links and hello to documentation you can trust. Give markcheck a try today!
