<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x：适用于所有媒介的反 AI 味与人性化技能" width="100%">
</p>

<p align="center">
  <a href="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml"><img src="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml/badge.svg" alt="tests"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="许可证：MIT"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 或更高"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="零依赖">
  <a href="#适用媒介"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID%20%7C%20ZH-7c3aed.svg" alt="英文、印尼文和中文"></a>
  <a href="#安装"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Claude Code 插件"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.5.1-0f172a.svg" alt="版本 0.5.1"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="欢迎 PR"></a>
</p>

<p align="center">
  <a href="README.md">English</a> &middot; <a href="README.id.md">Bahasa Indonesia</a> &middot; <a href="README.ms.md">Bahasa Melayu</a> &middot; <a href="README.es.md">Español</a> &middot; <a href="README.ja.md">日本語</a> &middot; <strong>简体中文</strong>
</p>

# not-just-x

适用于所有媒介的反 AI 味（anti-slop）与人性化（humanizer）技能，支持英文、印尼文和中文。

它会找出让文字听起来像机器写的习惯，解释原因，并改写成认真写作的人会写出的样子。事实保持不变。它适用于文章、社交媒体文案、产品页、求职文档、论文、代码注释和开发者文本、界面文案、文档、提示词以及数据叙事。一个技能文件夹，纯 Markdown 参考文件，小型 Node 脚本，零依赖。

名字来自每个模型都爱用的句式：“It's not just X, it's Y.”

**避开 AI 味、写得像个人，不一定非要前沿模型。** 规则、检查和改写指引都在普通文件和小脚本里，所以能配合你正在用的模型一起工作。

## 看一次真实修改

<img src="docs/assets/demo.png" alt="check.mjs 的真实终端输出：slop 分数从 92 降到 0，字词从 41 变成 25，没有已知模式残留，有一项事实需要核对，有一个空白需要用户填写。" width="100%">

**修改前**

> Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators.

**修改后**

> Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

最后的空白是故意的。原稿没有说读者后来告诉了他什么，所以技能选择提问，而不是编造。

## 它能做什么

**检测。** 标出薄弱句子并给出理由，给出 0 到 100 的 slop 分数。每个得分都能追溯到一条规则和一个句子。

**改写。** 可以检查、编辑、根据笔记写作，或重述机器味句子，同时保留作者原本的好句子、玩笑、结尾、段落节奏和语体。

**守护。** 在修改前后比较数字、单位、日期、名称、引文、链接、引用和限定词。缺失的事实会变成 `[fill in: ...]` 空白，而不是被编造。

**声音与核查。** 从两三个样本中提取作者的声音特征，检查论文引用和 p 值，并把英文、印尼文和中文分别处理，而不是互相翻译。

## 适用媒介

| 媒介 | 状态 | 内容 | 参考文件 |
|---|---|---|---|
| **内容** | 就绪 | 帖子、配文、长推、通讯、邮件、文章、广告 | [content core](skills/not-just-x/references/mediums/content/core.md) |
| **产品** | 就绪 | 落地页、商品页、价格、FAQ、界面文案、客服回复 | [product core](skills/not-just-x/references/mediums/product/core.md) |
| **求职** | 就绪 | CV、求职信、印尼语求职信、个人简介、评价、面试 | [career core](skills/not-just-x/references/mediums/career/core.md) |
| **学术** | 就绪 | 论文、学位论文、摘要、引用、图表、AI 使用声明 | [academic core](skills/not-just-x/references/mediums/academic/core.md) |
| **代码** | 就绪 | 注释、commit、pull request、评审、README、错误信息、日志、变更说明 | [code core](skills/not-just-x/references/mediums/code/core.md) |
| **UI/UX** | Beta | 微文案、错误提示、空/加载/成功状态、引导、通知、无障碍 | [ux core](skills/not-just-x/references/mediums/ux/core.md) |
| **文档** | Beta | 技术文档、API 参考、ADR、运维手册、复盘、更新日志 | [docs core](skills/not-just-x/references/mediums/docs/core.md) |
| **提示词** | Beta | 系统提示词、智能体指令、工具说明、RAG 引用、结构化输出 | [prompt core](skills/not-just-x/references/mediums/prompt/core.md) |
| **数据** | Beta | 仪表盘摘要、图表说明、指标叙事、数据字典 | [data core](skills/not-just-x/references/mediums/data/core.md) |
| **教育** | Beta | 作业反馈、评分量规、教案、讲解、测验题 | [education core](skills/not-just-x/references/mediums/education/core.md) |
| **正式文书** | Beta | 正式信函、公告、SOP、政策、通知 | [formal core](skills/not-just-x/references/mediums/formal/core.md) |

英文、印尼文和中文各有自己的参考文件：[english.md](skills/not-just-x/references/language/english.md)、[indonesian.md](skills/not-just-x/references/language/indonesian.md)、[chinese.md](skills/not-just-x/references/language/chinese.md)，另有 [register.md](skills/not-just-x/references/language/register.md) 和 [voice.md](skills/not-just-x/references/language/voice.md)。

### Core 与子媒介

每次请求都从通用约定 [core.md](skills/not-just-x/references/core.md)、上面的语言文件、一个领域 core 和最接近的子媒介文件开始。[manifest](skills/not-just-x/references/manifest.json) 列出了 11 个领域和 36 个子媒介，`route.mjs` 读取它来建议领域和子文件。

| 领域 | Core | 子媒介 |
|---|---|---|
| 内容 | [content core](skills/not-just-x/references/mediums/content/core.md) | [caption](skills/not-just-x/references/mediums/content/caption.md), [email](skills/not-just-x/references/mediums/content/email.md), [long-form](skills/not-just-x/references/mediums/content/long-form.md), [ads](skills/not-just-x/references/mediums/content/ads.md) |
| 产品 | [product core](skills/not-just-x/references/mediums/product/core.md) | [landing](skills/not-just-x/references/mediums/product/landing.md), [listing](skills/not-just-x/references/mediums/product/listing.md), [pricing-support](skills/not-just-x/references/mediums/product/pricing-support.md) |
| 求职 | [career core](skills/not-just-x/references/mediums/career/core.md) | [cv](skills/not-just-x/references/mediums/career/cv.md), [cover-letter](skills/not-just-x/references/mediums/career/cover-letter.md), [profile](skills/not-just-x/references/mediums/career/profile.md), [reviews](skills/not-just-x/references/mediums/career/reviews.md) |
| 学术 | [academic core](skills/not-just-x/references/mediums/academic/core.md) | [abstract](skills/not-just-x/references/mediums/academic/abstract.md), [paper](skills/not-just-x/references/mediums/academic/paper.md), [citations-stats](skills/not-just-x/references/mediums/academic/citations-stats.md) |
| 代码 | [code core](skills/not-just-x/references/mediums/code/core.md) | [comments](skills/not-just-x/references/mediums/code/comments.md), [commits-pr](skills/not-just-x/references/mediums/code/commits-pr.md), [readme-docs](skills/not-just-x/references/mediums/code/readme-docs.md), [errors-logs](skills/not-just-x/references/mediums/code/errors-logs.md) |
| UI/UX | [ux core](skills/not-just-x/references/mediums/ux/core.md) | [errors](skills/not-just-x/references/mediums/ux/errors.md), [microcopy](skills/not-just-x/references/mediums/ux/microcopy.md), [notifications-a11y](skills/not-just-x/references/mediums/ux/notifications-a11y.md) |
| 文档 | [docs core](skills/not-just-x/references/mediums/docs/core.md) | [readme-api](skills/not-just-x/references/mediums/docs/readme-api.md), [runbook-adr](skills/not-just-x/references/mediums/docs/runbook-adr.md), [changelog-release](skills/not-just-x/references/mediums/docs/changelog-release.md) |
| 提示词 | [prompt core](skills/not-just-x/references/mediums/prompt/core.md) | [system](skills/not-just-x/references/mediums/prompt/system.md), [tools](skills/not-just-x/references/mediums/prompt/tools.md), [rag-structured](skills/not-just-x/references/mediums/prompt/rag-structured.md) |
| 数据 | [data core](skills/not-just-x/references/mediums/data/core.md) | [dashboard](skills/not-just-x/references/mediums/data/dashboard.md), [charts](skills/not-just-x/references/mediums/data/charts.md), [metrics-dictionary](skills/not-just-x/references/mediums/data/metrics-dictionary.md) |
| 教育 | [education core](skills/not-just-x/references/mediums/education/core.md) | [feedback](skills/not-just-x/references/mediums/education/feedback.md), [rubric-lesson](skills/not-just-x/references/mediums/education/rubric-lesson.md), [quiz](skills/not-just-x/references/mediums/education/quiz.md) |
| 正式文书 | [formal core](skills/not-just-x/references/mediums/formal/core.md) | [letters](skills/not-just-x/references/mediums/formal/letters.md), [notices](skills/not-just-x/references/mediums/formal/notices.md), [policy-sop](skills/not-just-x/references/mediums/formal/policy-sop.md) |

## 安装

Claude Code 插件：

```
claude plugin marketplace add farrashaykar/not-just-x
claude plugin install not-just-x@not-just-x
```

其他智能体：把 [`skills/not-just-x`](skills/not-just-x) 文件夹复制到智能体读取技能的位置，例如 `.claude/skills/`、`.opencode/skills/` 或 `.agents/skills/`。技能只包含 `SKILL.md`、Markdown 参考文件和 Node 脚本，所以任何能读取技能的智能体都能用。脚本需要 Node 20 或更高版本，不需要额外安装包。没有 Node 时仍可阅读参考文件使用。

**保持最新。** 在 Claude Code 中，打开 `/plugin`（Marketplaces）里 `not-just-x` marketplace 的自动更新；也可以运行 `claude plugin marketplace update not-just-x`，再运行 `claude plugin update not-just-x`。如果技能是复制到其他智能体的文件夹，用 `node scripts/update.mjs` 检查 GitHub 上的新版本，`--apply` 会原地更新；在 git clone 里也可以直接 `git pull`。版本记录见 [CHANGELOG.md](CHANGELOG.md)。

也可以直接运行脚本：

```
node skills/not-just-x/scripts/slop.mjs draft.md
node skills/not-just-x/scripts/check.mjs --start draft.md
node skills/not-just-x/scripts/check.mjs draft.md
node skills/not-just-x/scripts/facts.mjs before.md after.md
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
node skills/not-just-x/scripts/route.mjs "bikinin caption ig"
```

一切都在本机运行。只有 `paper.mjs --lookup`（发送 DOI）和 `scripts/update.mjs`（检查 GitHub 上的新版本）会联网。你也可以用自己的话直接提要求：

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## 工作原理

技能先判断你要的是检查、编辑、根据笔记写作，还是匹配某个人的声音。它加载对应的语言和媒介参考文件，在有 Node 时使用确定性规则，然后进行第二遍检查，看编辑破坏了什么：丢失的事实或限定词、删掉的玩笑或结尾、合并的段落、被磨平的说法、语体漂移，或者一连串过短的句子。更多细节见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

## 效果如何

### 评估概览

| 评估 | 范围 | 最新结果 | 详情 |
|---|---|---|---|
| 单元与规则测试 | `tests/`，不调用模型 | 197 项测试通过 | `npm test` |
| 触发用例 | 20 条提示（10 条应触发，10 条应保持安静） | Claude Code 20/20，OpenCode 默认模型 20/20 | [docs/MODELS.md](docs/MODELS.md) |
| 行为用例 | 46 个用例（英文 23，印尼文 23） | 检查通过率：Claude Code 英文 98% / 印尼文 96%，OpenCode 默认模型 99% / 94% | [docs/MODELS.md](docs/MODELS.md) |
| 同行对比 | 24 个保留任务，英文 7 个技能、印尼文 9 个技能，评审三轮 | `not-just-x` 平均排名英文 4.3/7、印尼文 4.6/9；事实保留 100% / 99% | [evals/compare/RESULTS.md](evals/compare/RESULTS.md) |
| 检测工具基准 | 7 个开放检测工具，5% 误报阈值 | greyscope 在 5% FPR 下为 96.0%（AUC 0.991）；前后表来自此前的 Claude Code 运行，重跑待定 | [evals/detectors/README.md](evals/detectors/README.md) |
| 模型与运行环境矩阵 | Claude Code、OpenCode、7 个模型 | 各模型的触发与行为结果 | [docs/MODELS.md](docs/MODELS.md) |
| 路由与分类器实验 | BM25 路由、TF-IDF 分类器 | 路由已作为可选辅助工具采用；分类器因混杂审计被否定 | [experiments/README.md](experiments/README.md) |

### 同行对比

对比使用 24 份保留草稿，英文 12 份、印尼文 12 份。一个普通提示词、not-just-x 以及其他同行技能分别修改同一份草稿，再由不知道每个版本来自哪个技能的评审对每个版本进行三轮排序。以下是 2026 年 12 月 28 日的运行结果，编辑模型为 `deepseek/deepseek-v4.1-flash-1214`，评审模型为 `deepseek/deepseek-v4.1-flash-1214`。

| 英文技能 | 平均排名 | 印尼文技能 | 平均排名 |
|---|---|---|---|
| humanizer | 2.6 | avoid-ai-writing | 3.7 |
| avoid-ai-writing | 3.8 | humanizer-id | 4.4 |
| plain | 4.2 | humanizer | 4.4 |
| no-ai-slop | 4.2 | **not-just-x** | **4.6** |
| anti-slop | 4.2 | plain | 4.7 |
| **not-just-x** | **4.3** | anti-slop | 5.3 |
| stop-slop | 4.7 | humanizer-indonesia | 5.9 |
| | | no-ai-slop | 6.0 |
| | | stop-slop | 6.1 |

`not-just-x` 在英文中保留了 100% 列出的事实，印尼文为 99%，平均每篇新增 0.0 条，英文平均改动 0.2 条，印尼文 0.0 条。最强项是清晰度（英文 4.5/5，印尼文 4.9/5）和含义保留（英文 4.5/5，印尼文 4.3/5）。普通提示词在英文中排名更靠前（4.2 对 4.3）；在印尼文中 not-just-x 在九个技能中排第四。完整表格、区间和评审理由见 [evals/compare/RESULTS.md](evals/compare/RESULTS.md)，摘要见 [docs/BENCHMARKS.md](docs/BENCHMARKS.md)。

该次运行之后，技能在单独的练习集上继续调整，练习集数字从不作为正式结果；参考文件随后也重新组织。

### 检测工具

检测工具是次要指标，不能证明作者是谁。在此前的 Claude Code 对比中的 84 篇英文文本里，超过阈值的比例变化如下：

| 检测工具 | 修改前 | not-just-x 修改后 |
|---|---|---|
| desklib | 41.7% | 25.0% |
| tropa-mini | 50.0% | 41.7% |
| greyscope | 91.7% | 83.3% |
| vanguard（留出） | 83.3% | 83.3% |

英文校准使用 200 篇人类文本和 200 篇机器文本：greyscope 检出 96.0%，5% 误报（AUC 0.991）；tropa-mini 80.0%（0.945）；desklib 56.5%（0.870）；fast-detectgpt 12.0%（0.533，不进入前后对比）。没有印尼文检测工具达到 50% 的标准。完整表格和限制见 [evals/detectors/README.md](evals/detectors/README.md)。

### 已测试的模型和运行环境

本技能已在 Claude Code（`claude-sonnet-5-6`）和 OpenCode（`deepseek-v4.1-flash-1214`、`kimi-k3`、`deepseek-v4-pro`、`particle-1:free`、`flint-v1.1:free`、`intellect-4:free`）中测试。在 20 条提示的触发测试中，Claude Code 和 OpenCode 默认模型都通过了 20/20。在 46 个行为用例中，检查通过率为：Claude Code 英文 98%、印尼文 96%；OpenCode 默认模型英文 99%、印尼文 94%。完整数字和失败项见 [docs/MODELS.md](docs/MODELS.md)。

## 数据与证据

`data/texts/` 中可共享的文本包括英文 1,057 篇人类文本和 1,592 篇机器文本，印尼文 1,408 篇人类文本和 232 篇机器文本：人类新闻、维基百科、博客、讨论、精挑的 IndoNLU 评论以及多体裁机器文本。每个来源和许可证都列在 [data/README.md](data/README.md)。

规则共 109 条：19 条共享，44 条英文，35 条印尼文，11 条中文。参考文件包括通用 core、语言文件以及 11 个领域和 36 个子媒介，全部列在 `references/manifest.json`。在保留文本上，英文 AUC 为 0.795，印尼文为 0.919。逐规则表格见 [docs/evidence.md](docs/evidence.md)。测试有 197 项，在 Linux、Windows 和 macOS 上通过 CI 运行。

## 路线图

| 阶段 | 重点 | 状态 |
|---|---|---|
| 0 | 品牌重塑、README 视觉、仓库整理、发布 | 完成 |
| 1 | 加强现有五种媒介与评估可靠性 | 进行中 |
| 2 | 新媒介：UI/UX、文档、提示词 | Beta |
| 3 | 新媒介：数据、教育、正式文书 | Beta |
| 4 | CLI 包、GitHub Action、MCP 服务、多语言 | 持续 |

详细计划见 [docs/ROADMAP.md](docs/ROADMAP.md)。

## 它做不到的事

| 限制 | 含义 |
|---|---|
| 不能证明是谁写的 | 分数统计的是习惯。人也会有这些习惯，认真的机器文本则较少。不要用它指责学生或求职者。 |
| 不保证通过 AI 检测器 | 我们测试检测器并公开结果，但不会针对检测器调规则。 |
| 不知道你的故事 | 缺少细节时，它会提问或留下空白。笔记太少只会得到短文本。 |
| 不能代替你自己核对 | 重要内容发布前，请自己核对事实。 |
| 在随意文体上证据较少 | 可共享许可证的人类随意文本还很少，见 [data/README.md](data/README.md)。 |

如果学校或期刊要求声明使用 AI，请如实声明。这个技能不会删除这类声明。

## 仓库结构

| 文件夹 | 内容 |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | 技能本体：说明、按语言和媒介划分的参考文件、规则、脚本 |
| [data](data/README.md) | 目前以英文和印尼文为主的人类与机器文本，注明每个来源的许可证 |
| [docs](docs/ROADMAP.md) | 路线图、架构、基准、证据、FAQ 与素材 |
| [evals](evals/README.md) | 行为与触发用例、与其他技能的对比、检测工具基准 |
| [tests](tests) | 不调用模型的测试，每条规则自带示例 |
| [tools](tools) | 数据获取、生成、测量、仓库元数据、路由、更新、可视化与 MCP 服务 |
| [agents](agents/social-data-curator.md) | 收集和整理许可证清晰社交媒体数据的 subagent 流程 |
| [experiments](experiments/README.md) | 分类器和参考文件检索实验，含运行脚本和结果 |

## 参与贡献

最有帮助的是误报反馈：把句子和它为什么没问题发给我们。欢迎规则建议、新示例、许可证清晰的数据和新的媒介参考文件。请先读 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题通过 [SECURITY.md](SECURITY.md) 报告。

## 许可证与致谢

代码和说明采用 [MIT 许可证](LICENSE)。`data/` 中的文本保留各自来源的许可证。[CREDITS.md](CREDITS.md) 列出本项目借鉴的技能、论文和数据集。引用信息在 [CITATION.cff](CITATION.cff)。
