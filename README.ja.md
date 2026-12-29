<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x: ã‚ã‚‰ã‚†ã‚‹ãƒ¡ãƒ‡ã‚£ã‚¢ã®ãŸã‚ã® anti-slop ã¨ humanizer" width="100%">
</p>

<p align="center">
  <a href="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml"><img src="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml/badge.svg" alt="tests"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="ãƒ©ã‚¤ã‚»ãƒ³ã‚¹: MIT"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 ä»¥ä¸Š"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="ä¾å­˜ãªã—">
  <a href="#å¯¾å¿œãƒ¡ãƒ‡ã‚£ã‚¢"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID%20%7C%20ZH-7c3aed.svg" alt="è‹±èªžã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžã€ä¸­å›½èªž"></a>
  <a href="#ã‚¤ãƒ³ã‚¹ãƒˆãƒ¼ãƒ«"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Claude Code ãƒ—ãƒ©ã‚°ã‚¤ãƒ³"></a>
  <a href="https://toolindex.org/tools/not-just-x/"><img src="https://toolindex.org/badges/not-just-x.svg" alt="Listed in ToolIndex"></a>
  <a href="https://clawhub.ai/farrashaykar/skills/not-just-x"><img src="https://img.shields.io/badge/ClawHub-listed-ff6a3d.svg" alt="ClawHub"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.5.3-0f172a.svg" alt="ãƒãƒ¼ã‚¸ãƒ§ãƒ³ 0.5.3"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="PR æ­“è¿Ž"></a>
</p>

<p align="center">
  <a href="README.md">English</a> &middot; <a href="README.id.md">Bahasa Indonesia</a> &middot; <a href="README.ms.md">Bahasa Melayu</a> &middot; <a href="README.es.md">EspaÃ±ol</a> &middot; <strong>æ—¥æœ¬èªž</strong> &middot; <a href="README.zh.md">ç®€ä½“ä¸­æ–‡</a>
</p>

# not-just-x

ã‚ã‚‰ã‚†ã‚‹ãƒ¡ãƒ‡ã‚£ã‚¢ã®ãŸã‚ã® anti-slop / humanizer ã‚¹ã‚­ãƒ«ã€‚è‹±èªžã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžã€ä¸­å›½èªžã«å¯¾å¿œã—ã¦ã„ã¾ã™ã€‚

ãƒ†ã‚­ã‚¹ãƒˆã‚’æ©Ÿæ¢°ãŒæ›¸ã„ãŸã‚ˆã†ã«æ„Ÿã˜ã•ã›ã‚‹ç™–ã‚’è¦‹ã¤ã‘ã€ãã®ç†ç”±ã‚’èª¬æ˜Žã—ã€æ³¨æ„æ·±ã„äººãŒæ›¸ã„ãŸã‚ˆã†ã«èª­ã‚ã‚‹ã‚ˆã†æ›¸ãç›´ã—ã¾ã™ã€‚äº‹å®Ÿã¯ãã®ã¾ã¾æ®‹ã—ã¾ã™ã€‚æ–‡ç« ã€ã‚­ãƒ£ãƒ—ã‚·ãƒ§ãƒ³ã€è£½å“ãƒšãƒ¼ã‚¸ã€ã‚­ãƒ£ãƒªã‚¢æ–‡æ›¸ã€è«–æ–‡ã€ã‚³ãƒ¼ãƒ‰ã‚³ãƒ¡ãƒ³ãƒˆã‚„é–‹ç™ºè€…å‘ã‘ãƒ†ã‚­ã‚¹ãƒˆã€UI æ–‡è¨€ã€ãƒ‰ã‚­ãƒ¥ãƒ¡ãƒ³ãƒˆã€ãƒ—ãƒ­ãƒ³ãƒ—ãƒˆã€ãƒ‡ãƒ¼ã‚¿ã®èªžã‚Šã«å¯¾å¿œã—ã¾ã™ã€‚ã‚¹ã‚­ãƒ«ã¯ 1 ã¤ã®ãƒ•ã‚©ãƒ«ãƒ€ã€Markdown ã®ãƒªãƒ•ã‚¡ãƒ¬ãƒ³ã‚¹ã€å°ã•ãª Node ã‚¹ã‚¯ãƒªãƒ—ãƒˆã€ä¾å­˜ãƒ‘ãƒƒã‚±ãƒ¼ã‚¸ãªã—ã§å‹•ãã¾ã™ã€‚

åå‰ã¯ã©ã®ãƒ¢ãƒ‡ãƒ«ã‚‚å¥½ã‚€ã‚ã®ä¸€æ–‡ã‹ã‚‰æ¥ã¦ã„ã¾ã™ã€‚ã€ŒIt's not just X, it's Y.ã€

**AI ã‚¹ãƒ­ãƒƒãƒ—ã‚’é¿ã‘ãŸã‚Šã€äººé–“ã‚‰ã—ãæ›¸ã„ãŸã‚Šã™ã‚‹ã®ã«ã€ãƒ•ãƒ­ãƒ³ãƒ†ã‚£ã‚¢ãƒ¢ãƒ‡ãƒ«ã¯å¿…ãšã—ã‚‚å¿…è¦ã‚ã‚Šã¾ã›ã‚“ã€‚** ãƒ«ãƒ¼ãƒ«ã€ãƒã‚§ãƒƒã‚¯ã€æ›¸ãç›´ã—ã®æŒ‡é‡ã¯æ™®é€šã®ãƒ•ã‚¡ã‚¤ãƒ«ã¨å°ã•ãªã‚¹ã‚¯ãƒªãƒ—ãƒˆã«å…¥ã£ã¦ã„ã‚‹ã®ã§ã€ã™ã§ã«ä½¿ã£ã¦ã„ã‚‹ãƒ¢ãƒ‡ãƒ«ã¨ä¸€ç·’ã«å‹•ãã¾ã™ã€‚

## å®Ÿéš›ã®ç·¨é›†ä¾‹

<img src="docs/assets/demo.png" alt="check.mjs ã®å®Ÿéš›ã®ã‚¿ãƒ¼ãƒŸãƒŠãƒ«å‡ºåŠ›ã€‚slop ã‚¹ã‚³ã‚¢ãŒ 92 ã‹ã‚‰ 0ã€èªžæ•°ãŒ 41 ã‹ã‚‰ 25 ã«ãªã‚Šã€æ—¢çŸ¥ã®ãƒ‘ã‚¿ãƒ¼ãƒ³ã¯æ®‹ã‚‰ãšã€ç¢ºèªã™ã‚‹äº‹å®ŸãŒ 1 ã¤ã€ãƒ¦ãƒ¼ã‚¶ãƒ¼ãŒåŸ‹ã‚ã‚‹ã¹ãç©ºæ¬„ãŒ 1 ã¤è¡¨ç¤ºã•ã‚Œã¦ã„ã‚‹ã€‚" width="100%">

**Before**

> Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators.

**After**

> Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

æœ€å¾Œã®ç©ºæ¬„ã¯æ„å›³ã—ãŸã‚‚ã®ã§ã™ã€‚å…ƒã®ä¸‹æ›¸ãã«ã¯èª­è€…ã‹ã‚‰ä½•ã‚’èžã„ãŸã‹æ›¸ã‹ã‚Œã¦ã„ãªã„ã®ã§ã€ã‚¹ã‚­ãƒ«ã¯ä½œã‚Šè©±ã‚’ã›ãšè³ªå•ã¨ã—ã¦æ®‹ã—ã¾ã™ã€‚

## ã§ãã‚‹ã“ã¨

**æ¤œå‡ºã€‚** å¼±ã„æ–‡ã«ç†ç”±ã‚’ä»˜ã‘ã¦å°ã‚’ä»˜ã‘ã€0 ã‹ã‚‰ 100 ã® slop ã‚¹ã‚³ã‚¢ã‚’å‡ºã—ã¾ã™ã€‚ç‚¹ã¯ã™ã¹ã¦ãƒ«ãƒ¼ãƒ«ã¨æ–‡ã«ãŸã©ã‚Œã¾ã™ã€‚

**å¤‰æ›ã€‚** ãƒã‚§ãƒƒã‚¯ã€ç·¨é›†ã€ãƒ¡ãƒ¢ã‹ã‚‰ã®åŸ·ç­†ã€ã¾ãŸã¯æ©Ÿæ¢°çš„ãªæ–‡ã®èªžã‚Šç›´ã—ã‚’è¡Œã„ã¾ã™ã€‚æ›¸ãæ‰‹ã®è‰¯ã„ä¸€æ–‡ã€å†—è«‡ã€ç· ã‚ããã‚Šã€æ®µè½ã®åŒºåˆ‡ã‚Šã€ãƒ¬ã‚¸ã‚¹ã‚¿ãƒ¼ã¯æ®‹ã—ã¾ã™ã€‚

**ä¿è­·ã€‚** æ•°å­—ã€å˜ä½ã€æ—¥ä»˜ã€åå‰ã€å¼•ç”¨ã€ãƒªãƒ³ã‚¯ã€å‡ºå…¸ã€ hedge ã‚’ç·¨é›†ã®å‰å¾Œã§æ¯”è¼ƒã—ã¾ã™ã€‚æŠœã‘ãŸäº‹å®Ÿã¯ä½œã‚Šè©±ã«ã›ãš `[fill in: ...]` ã®ç©ºæ¬„ã«ã—ã¾ã™ã€‚

**å£°ã®èª¿æ•´ã¨ç¢ºèªã€‚** 2 ã¤ã‹ 3 ã¤ã®ã‚µãƒ³ãƒ—ãƒ«ã‹ã‚‰å£°ã®ãƒ—ãƒ­ãƒ•ã‚£ãƒ¼ãƒ«ã‚’ä½œã‚Šã€è«–æ–‡ã®å¼•ç”¨ã‚„ p å€¤ã‚’ç¢ºèªã—ã€è‹±èªžã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžã€ä¸­å›½èªžã¯ç›¸äº’ç¿»è¨³ã§ã¯ãªãåˆ¥ã€…ã«æ‰±ã„ã¾ã™ã€‚

## å¯¾å¿œãƒ¡ãƒ‡ã‚£ã‚¢

ã™ã¹ã¦ã®ä¾é ¼ã¯å…±é€šã®å¥‘ç´„ [core.md](skills/not-just-x/references/core.md)ã€è¨€èªžãƒ•ã‚¡ã‚¤ãƒ«ï¼ˆ[english.md](skills/not-just-x/references/language/english.md), [indonesian.md](skills/not-just-x/references/language/indonesian.md), [chinese.md](skills/not-just-x/references/language/chinese.md), [register.md](skills/not-just-x/references/language/register.md), [voice.md](skills/not-just-x/references/language/voice.md)ï¼‰ã€1 ã¤ã®ãƒ‰ãƒ¡ã‚¤ãƒ³ coreã€æœ€ã‚‚è¿‘ã„ã‚µãƒ–ãƒ¡ãƒ‡ã‚£ã‚¢ãƒ•ã‚¡ã‚¤ãƒ«ã‹ã‚‰å§‹ã¾ã‚Šã¾ã™ã€‚[manifest](skills/not-just-x/references/manifest.json) ã« 11 ãƒ‰ãƒ¡ã‚¤ãƒ³ã¨ 36 ã‚µãƒ–ãƒ¡ãƒ‡ã‚£ã‚¢ãŒè¼‰ã£ã¦ãŠã‚Šã€`route.mjs` ã¯ãã‚Œã‚’èª­ã‚“ã§ãƒ‰ãƒ¡ã‚¤ãƒ³ã¨ã‚µãƒ–ãƒ•ã‚¡ã‚¤ãƒ«ã‚’ææ¡ˆã—ã¾ã™ã€‚

| ãƒ¡ãƒ‡ã‚£ã‚¢ | çŠ¶æ…‹ | ã‚µãƒ–ãƒ¡ãƒ‡ã‚£ã‚¢ |
|---|---|---|
| **[ã‚³ãƒ³ãƒ†ãƒ³ãƒ„](skills/not-just-x/references/mediums/content/core.md)** | å¯¾å¿œæ¸ˆã¿ | [caption](skills/not-just-x/references/mediums/content/caption.md), [email](skills/not-just-x/references/mediums/content/email.md), [long-form](skills/not-just-x/references/mediums/content/long-form.md), [ads](skills/not-just-x/references/mediums/content/ads.md) |
| **[ãƒ—ãƒ­ãƒ€ã‚¯ãƒˆ](skills/not-just-x/references/mediums/product/core.md)** | å¯¾å¿œæ¸ˆã¿ | [landing](skills/not-just-x/references/mediums/product/landing.md), [listing](skills/not-just-x/references/mediums/product/listing.md), [pricing-support](skills/not-just-x/references/mediums/product/pricing-support.md) |
| **[ã‚­ãƒ£ãƒªã‚¢](skills/not-just-x/references/mediums/career/core.md)** | å¯¾å¿œæ¸ˆã¿ | [cv](skills/not-just-x/references/mediums/career/cv.md), [cover-letter](skills/not-just-x/references/mediums/career/cover-letter.md), [profile](skills/not-just-x/references/mediums/career/profile.md), [reviews](skills/not-just-x/references/mediums/career/reviews.md) |
| **[å­¦è¡“](skills/not-just-x/references/mediums/academic/core.md)** | å¯¾å¿œæ¸ˆã¿ | [abstract](skills/not-just-x/references/mediums/academic/abstract.md), [paper](skills/not-just-x/references/mediums/academic/paper.md), [citations-stats](skills/not-just-x/references/mediums/academic/citations-stats.md) |
| **[ã‚³ãƒ¼ãƒ‰](skills/not-just-x/references/mediums/code/core.md)** | å¯¾å¿œæ¸ˆã¿ | [comments](skills/not-just-x/references/mediums/code/comments.md), [commits-pr](skills/not-just-x/references/mediums/code/commits-pr.md), [readme-docs](skills/not-just-x/references/mediums/code/readme-docs.md), [errors-logs](skills/not-just-x/references/mediums/code/errors-logs.md) |
| **[UI/UX](skills/not-just-x/references/mediums/ux/core.md)** | ãƒ™ãƒ¼ã‚¿ | [errors](skills/not-just-x/references/mediums/ux/errors.md), [microcopy](skills/not-just-x/references/mediums/ux/microcopy.md), [notifications-a11y](skills/not-just-x/references/mediums/ux/notifications-a11y.md) |
| **[ãƒ‰ã‚­ãƒ¥ãƒ¡ãƒ³ãƒˆ](skills/not-just-x/references/mediums/docs/core.md)** | ãƒ™ãƒ¼ã‚¿ | [readme-api](skills/not-just-x/references/mediums/docs/readme-api.md), [runbook-adr](skills/not-just-x/references/mediums/docs/runbook-adr.md), [changelog-release](skills/not-just-x/references/mediums/docs/changelog-release.md) |
| **[ãƒ—ãƒ­ãƒ³ãƒ—ãƒˆ](skills/not-just-x/references/mediums/prompt/core.md)** | ãƒ™ãƒ¼ã‚¿ | [system](skills/not-just-x/references/mediums/prompt/system.md), [tools](skills/not-just-x/references/mediums/prompt/tools.md), [rag-structured](skills/not-just-x/references/mediums/prompt/rag-structured.md) |
| **[ãƒ‡ãƒ¼ã‚¿](skills/not-just-x/references/mediums/data/core.md)** | ãƒ™ãƒ¼ã‚¿ | [dashboard](skills/not-just-x/references/mediums/data/dashboard.md), [charts](skills/not-just-x/references/mediums/data/charts.md), [metrics-dictionary](skills/not-just-x/references/mediums/data/metrics-dictionary.md) |
| **[æ•™è‚²](skills/not-just-x/references/mediums/education/core.md)** | ãƒ™ãƒ¼ã‚¿ | [feedback](skills/not-just-x/references/mediums/education/feedback.md), [rubric-lesson](skills/not-just-x/references/mediums/education/rubric-lesson.md), [quiz](skills/not-just-x/references/mediums/education/quiz.md) |
| **[ãƒ•ã‚©ãƒ¼ãƒžãƒ«](skills/not-just-x/references/mediums/formal/core.md)** | ãƒ™ãƒ¼ã‚¿ | [letters](skills/not-just-x/references/mediums/formal/letters.md), [notices](skills/not-just-x/references/mediums/formal/notices.md), [policy-sop](skills/not-just-x/references/mediums/formal/policy-sop.md) |

## ã‚¤ãƒ³ã‚¹ãƒˆãƒ¼ãƒ«

Claude Code ãƒ—ãƒ©ã‚°ã‚¤ãƒ³:

```
claude plugin marketplace add farrashaykar/not-just-x
claude plugin install not-just-x@not-just-x
```

ã»ã‹ã®ã‚¨ãƒ¼ã‚¸ã‚§ãƒ³ãƒˆã§ã¯ã€[`skills/not-just-x`](skills/not-just-x) ãƒ•ã‚©ãƒ«ãƒ€ã‚’ã‚¨ãƒ¼ã‚¸ã‚§ãƒ³ãƒˆã®ã‚¹ã‚­ãƒ«ç½®ãå ´ã«ã‚³ãƒ”ãƒ¼ã—ã¾ã™ã€‚ãŸã¨ãˆã° `.claude/skills/`ã€`.opencode/skills/`ã€`.agents/skills/` ã§ã™ã€‚ã‚¹ã‚­ãƒ«ã¯ `SKILL.md`ã€Markdown ã®ãƒªãƒ•ã‚¡ãƒ¬ãƒ³ã‚¹ã€Node ã‚¹ã‚¯ãƒªãƒ—ãƒˆã ã‘ãªã®ã§ã€ã‚¹ã‚­ãƒ«ã‚’èª­ã‚ã‚‹ã‚¨ãƒ¼ã‚¸ã‚§ãƒ³ãƒˆãªã‚‰ä½¿ãˆã¾ã™ã€‚ã‚¹ã‚¯ãƒªãƒ—ãƒˆã«ã¯ Node 20 ä»¥ä¸ŠãŒå¿…è¦ã§ã€è¿½åŠ ãƒ‘ãƒƒã‚±ãƒ¼ã‚¸ã¯ä¸è¦ã§ã™ã€‚Node ãŒãªãã¦ã‚‚ãƒªãƒ•ã‚¡ãƒ¬ãƒ³ã‚¹ãƒ•ã‚¡ã‚¤ãƒ«ã§ä½¿ãˆã¾ã™ã€‚

**å¸¸ã«æœ€æ–°ã«ã€‚** Claude Code ã§ã¯ `/plugin`ï¼ˆMarketplacesï¼‰ã§ `not-just-x` marketplace ã®è‡ªå‹•æ›´æ–°ã‚’ã‚ªãƒ³ã«ã—ã¾ã™ã€‚æ‰‹å‹•ãªã‚‰ `claude plugin marketplace update not-just-x` ã®ã‚ã¨ `claude plugin update not-just-x` ã‚’å®Ÿè¡Œã—ã¾ã™ã€‚ã‚³ãƒ”ãƒ¼ã—ãŸã‚¹ã‚­ãƒ«ãƒ•ã‚©ãƒ«ãƒ€ã§ã¯ `node scripts/update.mjs` ãŒ GitHub ã®æ–°ã—ã„ãƒªãƒªãƒ¼ã‚¹ã‚’ç¢ºèªã—ã€`--apply` ã§ãã®å ´ã§æ›´æ–°ã—ã¾ã™ã€‚git clone ãªã‚‰ `git pull` ã§ã‚‚æ§‹ã„ã¾ã›ã‚“ã€‚ãƒªãƒªãƒ¼ã‚¹ã¯ [CHANGELOG.md](CHANGELOG.md) ã«ã‚ã‚Šã¾ã™ã€‚

ã‚¹ã‚¯ãƒªãƒ—ãƒˆã¯ç›´æŽ¥å®Ÿè¡Œã‚‚ã§ãã¾ã™:

```
node skills/not-just-x/scripts/slop.mjs draft.md
node skills/not-just-x/scripts/check.mjs --start draft.md
node skills/not-just-x/scripts/check.mjs draft.md
node skills/not-just-x/scripts/facts.mjs before.md after.md
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
node skills/not-just-x/scripts/route.mjs "bikinin caption ig"
```

ã™ã¹ã¦æ‰‹å…ƒã®ã‚³ãƒ³ãƒ”ãƒ¥ãƒ¼ã‚¿ã§å‹•ãã¾ã™ã€‚ãƒãƒƒãƒˆãƒ¯ãƒ¼ã‚¯ã‚’ä½¿ã†ã®ã¯ `paper.mjs --lookup`ï¼ˆDOI ã‚’é€ã‚‹ï¼‰ã¨ `scripts/update.mjs`ï¼ˆGitHub ã®æ–°ã—ã„ãƒªãƒªãƒ¼ã‚¹ã‚’ç¢ºèªã™ã‚‹ï¼‰ã ã‘ã§ã™ã€‚è‡ªåˆ†ã®è¨€è‘‰ã§é ¼ã‚€ã“ã¨ã‚‚ã§ãã¾ã™:

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## ä»•çµ„ã¿

ã¾ãšã€ãƒã‚§ãƒƒã‚¯ã€ç·¨é›†ã€ãƒ¡ãƒ¢ã‹ã‚‰ã®åŸ·ç­†ã€å£°ã®ç…§åˆã®ã©ã‚Œã‚’æ±‚ã‚ã‚‰ã‚Œã¦ã„ã‚‹ã‹ã‚’æ±ºã‚ã¾ã™ã€‚å¯¾å¿œã™ã‚‹è¨€èªžã¨ãƒ¡ãƒ‡ã‚£ã‚¢ã®ãƒªãƒ•ã‚¡ãƒ¬ãƒ³ã‚¹ã‚’èª­ã¿è¾¼ã¿ã€Node ãŒã‚ã‚Œã°æ±ºå®šçš„ãªãƒ«ãƒ¼ãƒ«ã‚’ä½¿ã„ã€ãã®ã‚ã¨ç·¨é›†ã§å£Šã‚Œã‚„ã™ã„ã‚‚ã®ã‚’äºŒå·¡ç›®ã§ç¢ºèªã—ã¾ã™ã€‚äº‹å®Ÿã‚„é™å®šèªžãŒæŠœã‘ã¦ã„ãªã„ã‹ã€å†—è«‡ã‚„ç· ã‚ããã‚ŠãŒæ¶ˆãˆã¦ã„ãªã„ã‹ã€æ®µè½ãŒçµåˆã•ã‚Œã¦ã„ãªã„ã‹ã€è¨€è‘‰ãŒå¹³æ¿ã«ãªã£ã¦ã„ãªã„ã‹ã€ãƒ¬ã‚¸ã‚¹ã‚¿ãƒ¼ãŒãšã‚Œã¦ã„ãªã„ã‹ã€çŸ­ãç¡¬ã„æ–‡ãŒç¶šã„ã¦ã„ãªã„ã‹ã§ã™ã€‚è©³ã—ãã¯ [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) ã«ã‚ã‚Šã¾ã™ã€‚

## è©•ä¾¡çµæžœ

### è©•ä¾¡ã®æ¦‚è¦

| è©•ä¾¡ | ç¯„å›² | æœ€æ–°çµæžœ | è©³ç´° |
|---|---|---|---|
| å˜ä½“ãƒ»ãƒ«ãƒ¼ãƒ«ãƒ†ã‚¹ãƒˆ | `tests/`ã€ãƒ¢ãƒ‡ãƒ«ãªã— | 199 ãƒ†ã‚¹ãƒˆåˆæ ¼ | `npm test` |
| ãƒˆãƒªã‚¬ãƒ¼ã‚±ãƒ¼ã‚¹ | 20 ãƒ—ãƒ­ãƒ³ãƒ—ãƒˆï¼ˆ10 èµ·å‹•ã€10 æ²ˆé»™ï¼‰ | Claude Code 20/20ã€OpenCode ãƒ‡ãƒ•ã‚©ãƒ«ãƒˆ 20/20 | [docs/MODELS.md](docs/MODELS.md) |
| æŒ¯ã‚‹èˆžã„ã‚±ãƒ¼ã‚¹ | 46 ã‚±ãƒ¼ã‚¹ï¼ˆè‹±èªž 23ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 23ï¼‰ | ãƒã‚§ãƒƒã‚¯åˆæ ¼ï¼šClaude Code è‹±èªž 98% / ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 96%ã€OpenCode ãƒ‡ãƒ•ã‚©ãƒ«ãƒˆ 99% / 94% | [docs/MODELS.md](docs/MODELS.md) |
| ãƒ”ã‚¢æ¯”è¼ƒ | ä¿æŒã‚¿ã‚¹ã‚¯ 24ã€è‹±èªž 7 armãƒ»ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 9 armã€å¯©æŸ» 3 å›ž | `not-just-x` ã®å¹³å‡é †ä½ è‹±èªž 4.3/7ãƒ»ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 4.6/9ã€äº‹å®Ÿä¿æŒ 100% / 99% | [evals/compare/RESULTS.md](evals/compare/RESULTS.md) |
| æ¤œå‡ºãƒ„ãƒ¼ãƒ«ã®ãƒ™ãƒ³ãƒãƒžãƒ¼ã‚¯ | ã‚ªãƒ¼ãƒ—ãƒ³æ¤œå‡ºãƒ„ãƒ¼ãƒ« 7ã€èª¤æ¤œå‡º 5% ã—ãã„å€¤ | greyscope ã¯ 5% FPR ã§ 96.0%ï¼ˆAUC 0.991ï¼‰ã€‚å‰å¾Œè¡¨ã¯ä»¥å‰ã® Claude Code å®Ÿè¡Œã€å†å®Ÿè¡Œã¯ä¿ç•™ | [evals/detectors/README.md](evals/detectors/README.md) |
| ãƒ¢ãƒ‡ãƒ«ã¨ãƒãƒ¼ãƒã‚¹ã®ãƒžãƒˆãƒªã‚¯ã‚¹ | Claude Codeã€OpenCodeã€7 ãƒ¢ãƒ‡ãƒ« | ãƒ¢ãƒ‡ãƒ«åˆ¥ã®ãƒˆãƒªã‚¬ãƒ¼ã¨æŒ¯ã‚‹èˆžã„ã®çµæžœ | [docs/MODELS.md](docs/MODELS.md) |
| ãƒ«ãƒ¼ãƒ†ã‚£ãƒ³ã‚°ã¨åˆ†é¡žå™¨ã®å®Ÿé¨“ | BM25 ãƒ«ãƒ¼ã‚¿ãƒ¼ã€TF-IDF åˆ†é¡žå™¨ | ãƒ«ãƒ¼ã‚¿ãƒ¼ã¯ä»»æ„ãƒ˜ãƒ«ãƒ‘ãƒ¼ã¨ã—ã¦æŽ¡ç”¨ã€åˆ†é¡žå™¨ã¯äº¤çµ¡ç›£æŸ»ã®å¾Œã§ä¸æŽ¡ç”¨ | [experiments/README.md](experiments/README.md) |

### ãƒ”ã‚¢ã¨ã®æ¯”è¼ƒ

æ¯”è¼ƒã«ã¯ä¿æŒã•ã‚ŒãŸ 24 æœ¬ã®ä¸‹æ›¸ãã‚’ä½¿ã„ã¾ã—ãŸã€‚è‹±èªž 12 æœ¬ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 12 æœ¬ã§ã™ã€‚ç´ ã®ãƒ—ãƒ­ãƒ³ãƒ—ãƒˆã€not-just-xã€ã»ã‹ã®ãƒ©ã‚¤ãƒ†ã‚£ãƒ³ã‚°ã‚¹ã‚­ãƒ«ãŒãã‚Œãžã‚ŒåŒã˜ä¸‹æ›¸ãã‚’ç·¨é›†ã—ã€ã©ã® arm ãŒä½œã£ãŸã‹çŸ¥ã‚‰ãªã„å¯©æŸ»å½¹ãŒå„ç‰ˆã‚’ 3 å›žé †ä½ä»˜ã‘ã—ã¾ã—ãŸã€‚ã“ã‚Œã¯ 2026 å¹´ 12 æœˆ 28 æ—¥ã®å®Ÿè¡Œã§ã€ç·¨é›†è€…ã¯ `deepseek/deepseek-v4.1-flash-1214`ã€å¯©æŸ»å½¹ã¯ `deepseek/deepseek-v4.1-flash-1214` ã§ã™ã€‚

| è‹±èªž arm | å¹³å‡é †ä½ | ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž arm | å¹³å‡é †ä½ |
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

`not-just-x` ã¯è‹±èªžã§è¨˜è¼‰ã•ã‚ŒãŸäº‹å®Ÿã® 100%ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžã§ 99% ã‚’æ®‹ã—ã€ãƒ†ã‚­ã‚¹ãƒˆã‚ãŸã‚Š 0.0 ä»¶ã®è¿½åŠ ã€å¤‰æ›´ã¯è‹±èªžã§ 0.2 ä»¶ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžã§ 0.0 ä»¶ã§ã—ãŸã€‚ã‚‚ã£ã¨ã‚‚å¼·ã‹ã£ãŸã®ã¯æ˜Žçž­ã•ï¼ˆè‹±èªž 4.5/5ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 4.9/5ï¼‰ã¨æ„å‘³ã®ä¿æŒï¼ˆè‹±èªž 4.5/5ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 4.3/5ï¼‰ã§ã™ã€‚ç´ ã®ãƒ—ãƒ­ãƒ³ãƒ—ãƒˆã¯è‹±èªžã§ä¸Šå›žã‚Šï¼ˆ4.2 å¯¾ 4.3ï¼‰ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžã§ã¯ not-just-x ã¯ 9 arm ä¸­ 4 ä½ã§ã—ãŸã€‚å®Œå…¨ãªè¡¨ã€åŒºé–“ã€å¯©æŸ»å½¹ã®ç†ç”±ã¯ [evals/compare/RESULTS.md](evals/compare/RESULTS.md)ã€è¦ç´„ã¯ [docs/BENCHMARKS.md](docs/BENCHMARKS.md) ã«ã‚ã‚Šã¾ã™ã€‚

ãã®å®Ÿè¡Œã®ã‚ã¨ã€åˆ¥ã® practice set ã§èª¿æ•´ã—ãªãŒã‚‰ã‚¹ã‚­ãƒ«ã¯å¤‰ã‚ã‚Šã€ãã®å¾Œãƒªãƒ•ã‚¡ãƒ¬ãƒ³ã‚¹ãƒ•ã‚¡ã‚¤ãƒ«ã‚‚å†æ§‹æˆã•ã‚Œã¾ã—ãŸã€‚practice ã®æ•°å­—ã¯çµæžœã¨ã—ã¦å…¬è¡¨ã—ã¾ã›ã‚“ã€‚

### æ¤œå‡ºãƒ„ãƒ¼ãƒ«

æ¤œå‡ºãƒ„ãƒ¼ãƒ«ã®ã‚¹ã‚³ã‚¢ã¯å‰¯æ¬¡çš„ãªæŒ‡æ¨™ã§ã€èª°ãŒæ›¸ã„ãŸã‹ã®è¨¼æ˜Žã§ã¯ã‚ã‚Šã¾ã›ã‚“ã€‚ä»¥å‰ã® Claude Code æ¯”è¼ƒã«ä½¿ã£ãŸè‹±èªž 84 æœ¬ã§ã¯ã€ã—ãã„å€¤ã‚’è¶…ãˆã‚‹å‰²åˆãŒæ¬¡ã®ã‚ˆã†ã«å‹•ãã¾ã—ãŸã€‚

| æ¤œå‡ºãƒ„ãƒ¼ãƒ« | ç·¨é›†å‰ | not-just-x ã®ç·¨é›†å¾Œ |
|---|---|---|
| desklib | 41.7% | 25.0% |
| tropa-mini | 50.0% | 41.7% |
| greyscope | 91.7% | 83.3% |
| vanguardï¼ˆheld outï¼‰ | 83.3% | 83.3% |

è‹±èªžã®ã‚­ãƒ£ãƒªãƒ–ãƒ¬ãƒ¼ã‚·ãƒ§ãƒ³ã¯äººé–“ 200 æœ¬ã¨æ©Ÿæ¢° 200 æœ¬ã§è¡Œã„ã€èª¤æ¤œå‡º 5% ã§ greyscope 96.0%ï¼ˆAUC 0.991ï¼‰ã€tropa-mini 80.0%ï¼ˆ0.945ï¼‰ã€desklib 56.5%ï¼ˆ0.870ï¼‰ã€fast-detectgpt 12.0%ï¼ˆ0.533ã€å‰å¾Œæ¯”è¼ƒã‹ã‚‰é™¤å¤–ï¼‰ã§ã—ãŸã€‚ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžã®æ¤œå‡ºãƒ„ãƒ¼ãƒ«ã¯ 50% ã®åŸºæº–ã«å±Šãã¾ã›ã‚“ã§ã—ãŸã€‚å®Œå…¨ãªè¡¨ã¨é™ç•Œã¯ [evals/detectors/README.md](evals/detectors/README.md) ã«ã‚ã‚Šã¾ã™ã€‚

### ãƒ†ã‚¹ãƒˆã—ãŸãƒ¢ãƒ‡ãƒ«ã¨ãƒãƒ¼ãƒã‚¹

ã“ã®ã‚¹ã‚­ãƒ«ã¯ Claude Codeï¼ˆ`claude-sonnet-5-6`ï¼‰ã¨ OpenCodeï¼ˆ`deepseek-v4.1-flash-1214`ã€`kimi-k3`ã€`deepseek-v4-pro`ã€`particle-1:free`ã€`flint-v1.1:free`ã€`intellect-4:free`ï¼‰ã§ãƒ†ã‚¹ãƒˆã—ã¦ã„ã¾ã™ã€‚20 ãƒ—ãƒ­ãƒ³ãƒ—ãƒˆã®ãƒˆãƒªã‚¬ãƒ¼ suite ã§ã¯ Claude Code ã¨ OpenCode ã®ãƒ‡ãƒ•ã‚©ãƒ«ãƒˆãƒ¢ãƒ‡ãƒ«ãŒã©ã¡ã‚‰ã‚‚ 20/20 ã§åˆæ ¼ã—ã¾ã—ãŸã€‚46 ã‚±ãƒ¼ã‚¹ã® behaviour suite ã§ã¯ã€ãƒã‚§ãƒƒã‚¯åˆæ ¼çŽ‡ã¯ Claude Code ãŒè‹±èªž 98%ãƒ»ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 96%ã€OpenCode ã®ãƒ‡ãƒ•ã‚©ãƒ«ãƒˆãƒ¢ãƒ‡ãƒ«ãŒè‹±èªž 99%ãƒ»ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 94% ã§ã—ãŸã€‚è©³ç´°ãªæ•°å€¤ã¨å¤±æ•—ã¯ [docs/MODELS.md](docs/MODELS.md) ã«ã‚ã‚Šã¾ã™ã€‚

## ãƒ‡ãƒ¼ã‚¿ã¨æ ¹æ‹ 

`data/texts/` ã§å…±æœ‰ã§ãã‚‹ãƒ†ã‚­ã‚¹ãƒˆã¯ã€è‹±èªžãŒäººé–“ 1,057 æœ¬ã¨æ©Ÿæ¢° 1,592 æœ¬ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžãŒäººé–“ 1,408 æœ¬ã¨æ©Ÿæ¢° 232 æœ¬ã§ã™ã€‚äººé–“ã®ã‚¸ãƒ£ãƒ¼ãƒŠãƒªã‚ºãƒ ã€Wikipediaã€ãƒ–ãƒ­ã‚°ã€æŽ²ç¤ºæ¿ã®è­°è«–ã€åŽ³é¸ã—ãŸ IndoNLU ã®ãƒ¬ãƒ“ãƒ¥ãƒ¼ã€è¤‡æ•°ã‚¸ãƒ£ãƒ³ãƒ«ã®æ©Ÿæ¢°ãƒ†ã‚­ã‚¹ãƒˆã‚’å«ã¿ã¾ã™ã€‚å‡ºå…¸ã¨ãƒ©ã‚¤ã‚»ãƒ³ã‚¹ã¯ã™ã¹ã¦ [data/README.md](data/README.md) ã«ã‚ã‚Šã¾ã™ã€‚

ãƒ«ãƒ¼ãƒ«ã¯ 109 å€‹ã§ã€å…±æœ‰ 19ã€è‹±èªž 44ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 35ã€ä¸­å›½èªž 11 ã§ã™ã€‚ãƒªãƒ•ã‚¡ãƒ¬ãƒ³ã‚¹ã¯å…±é€š coreã€è¨€èªžãƒ•ã‚¡ã‚¤ãƒ«ã€11 ãƒ‰ãƒ¡ã‚¤ãƒ³ã¨ 36 ã‚µãƒ–ãƒ¡ãƒ‡ã‚£ã‚¢ã§ã€ã™ã¹ã¦ `references/manifest.json` ã«è¼‰ã£ã¦ã„ã¾ã™ã€‚ä¿æŒã•ã‚ŒãŸãƒ†ã‚­ã‚¹ãƒˆã§ã‚¹ã‚³ã‚¢ã® AUC ã¯è‹±èªž 0.795ã€ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªž 0.919 ã§ã—ãŸã€‚ãƒ«ãƒ¼ãƒ«ã”ã¨ã®è¡¨ã¯ [docs/evidence.md](docs/evidence.md) ã«ã‚ã‚Šã¾ã™ã€‚ãƒ†ã‚¹ãƒˆã¯ 199 ä»¶ã‚ã‚Šã€CI ã§ Linuxã€Windowsã€macOS ä¸Šã§å‹•ãã¾ã™ã€‚

## ãƒ­ãƒ¼ãƒ‰ãƒžãƒƒãƒ—

| ãƒ•ã‚§ãƒ¼ã‚º | å†…å®¹ | çŠ¶æ…‹ |
|---|---|---|
| 0 | ãƒªãƒ–ãƒ©ãƒ³ãƒ‰ã€README ã®ãƒ“ã‚¸ãƒ¥ã‚¢ãƒ«ã€ãƒªãƒã‚¸ãƒˆãƒªæ•´å‚™ã€ãƒªãƒªãƒ¼ã‚¹ | å®Œäº† |
| 1 | Contentã€Productã€Careerã€Academicã€Code ã¨è©•ä¾¡ã®ä¿¡é ¼æ€§ã‚’å¼·åŒ– | é€²è¡Œä¸­ |
| 2 | æ–°ã—ã„ãƒ¡ãƒ‡ã‚£ã‚¢: UI/UXã€Docsã€Prompts | ãƒ™ãƒ¼ã‚¿ |
| 3 | æ–°ã—ã„ãƒ¡ãƒ‡ã‚£ã‚¢: Dataã€Educationã€Formal | ãƒ™ãƒ¼ã‚¿ |
| 4 | CLI ãƒ‘ãƒƒã‚±ãƒ¼ã‚¸ã€GitHub Actionã€MCP ã‚µãƒ¼ãƒãƒ¼ã€å¤šè¨€èªžåŒ– | ç¶™ç¶šä¸­ |

é …ç›®ã”ã¨ã®è¨ˆç”»ã¯ [docs/ROADMAP.md](docs/ROADMAP.md) ã«ã‚ã‚Šã¾ã™ã€‚

## ã§ããªã„ã“ã¨

| é™ç•Œ | æ„å‘³ |
|---|---|
| èª°ãŒæ›¸ã„ãŸã‹ã¯è¨¼æ˜Žã§ããªã„ | ã‚¹ã‚³ã‚¢ãŒæ•°ãˆã‚‹ã®ã¯ç™–ã§ã™ã€‚äººé–“ã«ã‚‚ã‚ã‚‹ç™–ã§ã€ä¸å¯§ãªæ©Ÿæ¢°æ–‡ã«ã¯å°‘ãªã„ã ã‘ã§ã™ã€‚å­¦ç”Ÿã‚„å¿œå‹Ÿè€…ã‚’è²¬ã‚ã‚‹è¨¼æ‹ ã«ã¯ã—ãªã„ã§ãã ã•ã„ã€‚ |
| AI æ¤œå‡ºãƒ„ãƒ¼ãƒ«ã®é€šéŽã¯ä¿è¨¼ã—ãªã„ | æ¤œå‡ºãƒ„ãƒ¼ãƒ«ã§è©¦ã—ãŸçµæžœã¯å…¬é–‹ã—ã¾ã™ãŒã€ãƒ„ãƒ¼ãƒ«ã«åˆã‚ã›ãŸèª¿æ•´ã¯ã—ã¾ã›ã‚“ã€‚ |
| ã‚ãªãŸã®è©±ã¯çŸ¥ã‚‰ãªã„ | è©³ç´°ãŒãªã‘ã‚Œã°è³ªå•ã™ã‚‹ã‹ç©ºæ¬„ã‚’æ®‹ã—ã¾ã™ã€‚ãƒ¡ãƒ¢ãŒè–„ã‘ã‚Œã°çŸ­ã„ãƒ†ã‚­ã‚¹ãƒˆã«ãªã‚Šã¾ã™ã€‚ |
| ã‚ãªãŸã®èª­è§£ã®ä»£ã‚ã‚Šã«ã¯ãªã‚‰ãªã„ | å¤§äº‹ãªã‚‚ã®ã‚’å‡ºã™å‰ã«ã€äº‹å®Ÿã‚’è‡ªåˆ†ã§æ¯”ã¹ã¦ãã ã•ã„ã€‚ |
| ã‚«ã‚¸ãƒ¥ã‚¢ãƒ«ãªæ–‡ç« ã§ã¯è¨¼æ‹ ãŒå°‘ãªã„ | å…±æœ‰ã§ãã‚‹ãƒ©ã‚¤ã‚»ãƒ³ã‚¹ã®äººé–“ã®ã‚«ã‚¸ãƒ¥ã‚¢ãƒ«æ–‡ãŒã¾ã å°‘ãªã„ãŸã‚ã§ã™ã€‚[data/README.md](data/README.md) ã‚’å‚ç…§ã—ã¦ãã ã•ã„ã€‚ |

å¤§å­¦ã‚„ã‚¸ãƒ£ãƒ¼ãƒŠãƒ«ãŒ AI åˆ©ç”¨ã®ç”³å‘Šã‚’æ±‚ã‚ã‚‹å ´åˆã¯ã€ç”³å‘Šã—ã¦ãã ã•ã„ã€‚ã“ã®ã‚¹ã‚­ãƒ«ã¯ãã®æ³¨è¨˜ã‚’æ¶ˆã—ã¾ã›ã‚“ã€‚

## ã“ã®ãƒªãƒã‚¸ãƒˆãƒªã®æ§‹æˆ

| ãƒ•ã‚©ãƒ«ãƒ€ | å†…å®¹ |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | ã‚¹ã‚­ãƒ«æœ¬ä½“ã€‚æŒ‡ç¤ºã€è¨€èªžã¨ãƒ¡ãƒ‡ã‚£ã‚¢åˆ¥ã®ãƒªãƒ•ã‚¡ãƒ¬ãƒ³ã‚¹ã€ãƒ«ãƒ¼ãƒ«ã€ã‚¹ã‚¯ãƒªãƒ—ãƒˆ |
| [data](data/README.md) | è‹±èªžã¨ã‚¤ãƒ³ãƒ‰ãƒã‚·ã‚¢èªžã®äººé–“ã¨æ©Ÿæ¢°ã®ãƒ†ã‚­ã‚¹ãƒˆï¼ˆä¸­å›½èªžã‚³ãƒ¼ãƒ‘ã‚¹ã¯æœªåŽéŒ²ï¼‰ã€å‡ºå…¸ã”ã¨ã®ãƒ©ã‚¤ã‚»ãƒ³ã‚¹ |
| [docs](docs/ROADMAP.md) | ãƒ­ãƒ¼ãƒ‰ãƒžãƒƒãƒ—ã€ã‚¢ãƒ¼ã‚­ãƒ†ã‚¯ãƒãƒ£ã€ãƒ™ãƒ³ãƒãƒžãƒ¼ã‚¯ã€æ ¹æ‹ ã€FAQã€ç´ æ |
| [evals](evals/README.md) | æŒ¯ã‚‹èˆžã„ã¨èµ·å‹•ã®ã‚±ãƒ¼ã‚¹ã€ã»ã‹ã®ã‚¹ã‚­ãƒ«ã¨ã®æ¯”è¼ƒã€æ¤œå‡ºãƒ„ãƒ¼ãƒ«ã®ãƒ™ãƒ³ãƒãƒžãƒ¼ã‚¯ |
| [tests](tests) | ãƒ¢ãƒ‡ãƒ«ãªã—ã®ãƒ†ã‚¹ãƒˆã€‚å„ãƒ«ãƒ¼ãƒ«ãŒè‡ªåˆ†ã®ä¾‹ã‚’æŒã£ã¦ã„ã¾ã™ |
| [tools](tools) | ãƒ‡ãƒ¼ã‚¿å–å¾—ã€ç”Ÿæˆã€è¨ˆæ¸¬ã€ãƒªãƒã‚¸ãƒˆãƒª metadataã€ãƒ«ãƒ¼ãƒ†ã‚£ãƒ³ã‚°ã€æ›´æ–°ã€ãƒ“ã‚¸ãƒ¥ã‚¢ãƒ«ç”Ÿæˆ |
| [agents](agents/social-data-curator.md) | ãƒ©ã‚¤ã‚»ãƒ³ã‚¹ãŒæ˜Žç¢ºãªã‚½ãƒ¼ã‚·ãƒ£ãƒ«ãƒ¡ãƒ‡ã‚£ã‚¢ãƒ‡ãƒ¼ã‚¿ã‚’åŽé›†ãƒ»æ•´ç†ã™ã‚‹ subagent ã®æ‰‹é † |
| [experiments](experiments/README.md) | åˆ†é¡žå™¨ã¨å‚ç…§æ¤œç´¢ã®å®Ÿé¨“ã€‚å®Ÿè¡Œã‚¹ã‚¯ãƒªãƒ—ãƒˆã¨çµæžœã¤ã |

## ã‚³ãƒ³ãƒˆãƒªãƒ“ãƒ¥ãƒ¼ãƒˆ

èª¤æ¤œå‡ºã®å ±å‘ŠãŒã„ã¡ã°ã‚“å½¹ã«ç«‹ã¡ã¾ã™ã€‚æ–‡ã¨ã€ãªãœãã‚ŒãŒå•é¡Œãªã„ã‹ã‚’é€ã£ã¦ãã ã•ã„ã€‚ãƒ«ãƒ¼ãƒ«ã®ææ¡ˆã€æ–°ã—ã„ä¾‹ã€ãƒ©ã‚¤ã‚»ãƒ³ã‚¹ãŒæ˜Žç¢ºãªãƒ‡ãƒ¼ã‚¿ã€æ–°ã—ã„ãƒ¡ãƒ‡ã‚£ã‚¢ã®ãƒªãƒ•ã‚¡ãƒ¬ãƒ³ã‚¹ã‚’æ­“è¿Žã—ã¾ã™ã€‚ã¾ãš [CONTRIBUTING.md](CONTRIBUTING.md) ã‚’èª­ã‚“ã§ãã ã•ã„ã€‚ã‚»ã‚­ãƒ¥ãƒªãƒ†ã‚£ã®å ±å‘Šã¯ [SECURITY.md](SECURITY.md) ã¸ã€‚

## ãƒ©ã‚¤ã‚»ãƒ³ã‚¹ã¨ã‚¯ãƒ¬ã‚¸ãƒƒãƒˆ

ã‚³ãƒ¼ãƒ‰ã¨æŒ‡ç¤ºã¯ [MIT ãƒ©ã‚¤ã‚»ãƒ³ã‚¹](LICENSE) ã§ã™ã€‚`data/` ã®ãƒ†ã‚­ã‚¹ãƒˆã¯ãã‚Œãžã‚Œã®å‡ºå…¸ã®ãƒ©ã‚¤ã‚»ãƒ³ã‚¹ã‚’ä¿ã¡ã¾ã™ã€‚[CREDITS.md](CREDITS.md) ã«ã€ã“ã®ãƒ—ãƒ­ã‚¸ã‚§ã‚¯ãƒˆãŒå­¦ã‚“ã ã‚¹ã‚­ãƒ«ã€è«–æ–‡ã€ãƒ‡ãƒ¼ã‚¿ã‚»ãƒƒãƒˆã‚’æŒ™ã’ã¦ã„ã¾ã™ã€‚å¼•ç”¨ãƒ¡ã‚¿ãƒ‡ãƒ¼ã‚¿ã¯ [CITATION.cff](CITATION.cff) ã«ã‚ã‚Šã¾ã™ã€‚
