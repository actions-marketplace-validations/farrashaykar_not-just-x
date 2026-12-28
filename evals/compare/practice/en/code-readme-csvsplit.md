---
domain: code
register: technical, short
request: Edit this README section so it doesn't read like AI wrote it. It's for developers who want to know in a minute whether the tool fits.
writer: claude-haiku-5-5
prompt: |
  Write the introduction, features and usage part of a README, about 180 words, for csvsplit, a command line tool that splits large CSV files. Facts:
  - usage: `csvsplit --rows 50000 input.csv`
  - the default is 10,000 rows per file
  - the header row is repeated in every output file
  - needs Node 20 or newer
  - it does not handle line breaks inside quoted fields
  - used about 30 MB of memory on a 2 GB file, measured once on one laptop
  - MIT licence
facts:
- the command :: csvsplit --rows 50000 input.csv
- 10,000 rows by default :: 10,000 | 10000 | 10k
- the header is repeated in every file :: header
- Node 20 or newer :: Node 20 | Node.js 20 | Node 20+ | Node >= 20 | Node.js >= 20 | Node.js version 20 | Node.js v20
- line breaks inside quoted fields are not handled :: quoted
- about 30 MB of memory :: 30 MB | 30MB
- on a 2 GB file :: 2 GB | 2GB
- measured once on one laptop :: laptop
avoid:
- an option or flag that the draft does not show
- a speed figure or a comparison with other tools
- an install command that the draft does not show
---
# csvsplit

csvsplit is a command line tool that splits large CSV files into smaller ones. Each output file is a valid CSV you can open in a spreadsheet, load into a database, or process with a script, without loading the whole original file at once.

## Features

- **Row-based splitting:** Set the number of data rows per output file with `--rows`. The default is 10,000.
- **Header repeated:** The header row appears at the top of every output file, so each part can be used on its own.
- **Low memory use:** In one test on a 2 GB file on a single laptop, csvsplit used about 30 MB of memory. Results will vary by machine and file.

## Usage

Split a file into parts of 50,000 rows each:

```bash
csvsplit --rows 50000 input.csv
```

If you omit `--rows`, csvsplit writes 10,000 rows per file.

**Requirements:** Node.js 20 or newer.

**Limitation:** csvsplit does not handle line breaks inside quoted fields, so files containing them may be split incorrectly.
