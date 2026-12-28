# Credits

The rules were written for this project and measured on the texts in [data/](data/README.md). These projects showed the way, and some of the habits
they describe are in our lists too:

- [blader/humanizer](https://github.com/blader/humanizer) (MIT), based on Wikipedia's guide "Signs of AI writing"
- [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) (MIT)
- [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) (MIT)

[data/README.md](data/README.md) names the source and the licence of every text.

The evaluation uses other people's work as well:

- The comparison in [evals/compare/](evals/compare/README.md) downloads six skills at a pinned commit: the three above,
  [conorbronsdon/avoid-ai-writing](https://github.com/conorbronsdon/avoid-ai-writing),
  [adhiprib/humanizer-indonesia](https://github.com/adhiprib/humanizer-indonesia) and [apissaj/humanizer-id](https://github.com/apissaj/humanizer-id). All are MIT.
- Its word list comes from [berenslab/llm-excess-vocab](https://github.com/berenslab/llm-excess-vocab) (MIT), the data behind Kobak et al., "Delving into
  LLM-assisted writing in biomedical publications through excess vocabulary".
- The detectors are named with commit and licence in [evals/detectors/README.md](evals/detectors/README.md).

None of these files are part of this repository.
