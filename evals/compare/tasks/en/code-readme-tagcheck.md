---
domain: code
register: technical, short
request: Edit this README section so it does not read like AI wrote it. It is for developers who want to know in a minute whether the tool fits.
writer: deepseek-v4.1-flash-1214
prompt: |
  Write the introduction, usage and limitations part of a README, about 160 words, for tagcheck, a command line tool that checks HTML templates for unclosed tags. Facts:
  - usage: tagcheck src/
  - checks HTML templates for unclosed tags
  - ignores <br> and <img>
  - --strict also flags an unclosed <li>
  - reads folders listed in .tagcheckignore
  - exits with code 1 when it finds an unclosed tag
  - checked 380 templates in 1.8 seconds, measured once on one laptop
  - requires Node 20 or newer
  - does not validate attribute names
  - no install command is shown in this section
  
  Write only the draft text. Do not add a note or wrap the whole answer in a code fence. Write a typical AI assistant first draft: polished, enthusiastic and generic, with obvious AI habits such as stock transitions, rule-of-three lists, inflated claims and a summary or call to action, but include every fact.
facts:
- tool is called tagcheck :: tagcheck
- usage is tagcheck src/ :: tagcheck src/
- checks HTML templates for unclosed tags :: unclosed tags
- ignores <br> and <img> :: <br> | <img>
- --strict also flags an unclosed <li> :: --strict | <li>
- reads folders listed in .tagcheckignore :: .tagcheckignore
- exits with code 1 when it finds an unclosed tag :: code 1
- checked 380 templates in 1.8 seconds :: 380 | 1.8 seconds
- requires Node 20 or newer :: Node 20
- does not validate attribute names :: attribute names
avoid:
- an install command
- a speed comparison with another tool
- a flag or config file the draft does not mention
---
# tagcheck

## Introduction

In today's fast-paced world of web development, keeping HTML templates clean, consistent, and error-free is more important than ever. That's where tagcheck comes in. This powerful, lightweight command line tool effortlessly checks HTML templates for unclosed tags, helping you catch markup issues early and keep your workflow moving. It's a game-changer for developers who value quality and speed.

## Usage

Getting started is simple: run `tagcheck src/`. By default, tagcheck ignores `<br>` and `<img>`, while `--strict` also flags an unclosed `<li>`. It reads folders listed in `.tagcheckignore`, and exits with code 1 when it finds an unclosed tag. In one benchmark, it checked 380 templates in just 1.8 seconds—measured once on one laptop.

## Limitations

No tool is perfect, and tagcheck is no exception. It requires Node 20 or newer and does not validate attribute names.

## Conclusion

Ready to streamline your template checks? Give tagcheck a try today and elevate your development workflow!
