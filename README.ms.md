<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x: anti-slop dan humanizer untuk semua medium" width="100%">
</p>

<p align="center">
  <a href="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml"><img src="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml/badge.svg" alt="ujian"></a>
  <a href="https://github.com/farrashaykar/not-just-x/releases/latest"><img src="https://img.shields.io/github/v/release/farrashaykar/not-just-x?label=version&color=0f172a" alt="Rilis terkini"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="Lesen: MIT"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 atau lebih baharu"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="Tiada dependensi">
  <a href="#apa-yang-ditangani"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID%20%7C%20ZH-7c3aed.svg" alt="Inggeris, Indonesia dan Mandarin"></a>
  <a href="#pemasangan"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Plugin Claude Code"></a>
</p>

<p align="center">
  <a href="https://github.com/farrashaykar/not-just-x/stargazers"><img src="https://img.shields.io/github/stars/farrashaykar/not-just-x?label=stars&color=0f172a" alt="Bintang GitHub"></a>
  <a href="https://clawhub.ai/farrashaykar/skills/not-just-x"><img src="https://img.shields.io/badge/ClawHub-listed-ff6a3d.svg" alt="ClawHub"></a>
  <a href="https://upstar.dev/r/farrashaykar/not-just-x"><img src="https://upstar.dev/badge/farrashaykar/not-just-x.svg" alt="Upstar: #3 dalam Claude Code"></a>
  <a href="https://trendoday.com/github/repo/farrashaykar/not-just-x"><img src="https://trendoday.com/badge/github/repo/farrashaykar/not-just-x.svg?size=s&style=flat" alt="Trendoday: kedudukan terbaik #3 di Rising, 28 Dis 2026"></a>
  <a href="https://skillsdepository.com/skills/gh-farrashaykar-not-just-x/"><img src="https://skillsdepository.com/badges/scan-a.svg" alt="Skills Depository: imbasan A"></a>
</p>

<p align="center">
  <a href="https://github.com/farrashaykar/not-just-x/issues"><img src="https://img.shields.io/badge/support-GitHub%20issues-181717.svg?logo=github" alt="Sokongan: GitHub issues"></a>
  <a href="https://github.com/farrashaykar/not-just-x/issues/new/choose"><img src="https://img.shields.io/badge/ideas-welcome-brightgreen.svg" alt="Idea dialu-alukan"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="PR dialu-alukan"></a>
  <a href="#model-dan-harness-yang-telah-diuji"><img src="https://img.shields.io/badge/harness-Claude%20Code%20%7C%20OpenCode%20%7C%20any%20agent-8A2BE2.svg" alt="Harness: Claude Code, OpenCode atau mana-mana agen"></a>
  <a href="#kotak-alat"><img src="https://img.shields.io/badge/interfaces-CLI%20%7C%20MCP%20%7C%20Action-blue.svg" alt="Antara muka: CLI, pelayan MCP dan GitHub Action"></a>
</p>

<p align="center">
  <a href="README.md">English</a> &middot; <a href="README.id.md">Bahasa Indonesia</a> &middot; <strong>Bahasa Melayu</strong> &middot; <a href="README.es.md">Español</a> &middot; <a href="README.ja.md">日本語</a> &middot; <a href="README.zh.md">简体中文</a>
</p>

# not-just-x

Skill anti-slop dan humanizer untuk semua medium, dalam bahasa Inggeris, Indonesia dan Mandarin.

Ia mencari kebiasaan yang membuat teks terdengar seperti buatan mesin, menerangkan sebabnya, dan menulis semula supaya bunyinya seperti tulisan orang yang teliti. Fakta kekal. Ia berfungsi untuk prosa, caption, halaman produk, dokumen kerjaya, kertas akademik, komen kod dan teks pembangun, string UI, dokumentasi, prompt serta naratif data. Satu folder skill, rujukan Markdown biasa, skrip Node kecil, tanpa dependensi.

Nama ini datang daripada ayat yang digemari setiap model: "It's not just X, it's Y."

**Anda tidak perlu model frontier untuk mengelakkan AI slop atau menulis seperti manusia.** Peraturan, semakan dan panduan menulis semula berada dalam fail biasa dan skrip kecil, jadi ia berfungsi bersama model yang anda sudah gunakan.

## Bukti sekilas

| Isyarat | Hasil |
|---|---|
| Ujian dan saiz | 243 ujian, sifar kebergantungan, CI di Linux dan Windows (aliran kerja manual macOS); 11 domain, 39 sub-medium dan 131 peraturan untuk Inggeris, Indonesia dan Mandarin |
| Fakta dan makna | 100% fakta tersenarai dikekalkan dalam bahasa Inggeris dan 99% dalam bahasa Indonesia pada perbandingan rasmi; 0 pernyataan ditambah setiap teks dalam kedua-dua bahasa |
| Skor peraturan | AUC held-out 0.920 dalam bahasa Indonesia dan 0.795 dalam bahasa Inggeris |
| Pencetus dan tingkah laku | 20/20 prompt pencetus pada Claude Code dan model lalai OpenCode; 94% hingga 99% semakan tingkah laku lulus pada kedua-dua model |
| Rakan dan pengesan | Purata kedudukan 4.3/7 dalam bahasa Inggeris dan 4.6/9 dalam bahasa Indonesia; teks desklib melebihi ambang turun daripada 41.7% ke 8.3% (12 pasangan) |

Perbandingan rakan ialah larian held-out 28 Disember 2026 (snapshot 0.5.2); jalankan semula pengesan masih separa dan model lebih besar perlukan GPU. Lihat [RESULTS.md](evals/compare/RESULTS.md) dan [evals/detectors/README.md](evals/detectors/README.md).

**Mula sekarang:** pasang plugin Claude Code (`claude plugin marketplace add farrashaykar/not-just-x`, kemudian `claude plugin install not-just-x@not-just-x`), salin [`skills/not-just-x`](skills/not-just-x) untuk agen lain, atau guna [GitHub Action](docs/ACTION.md).

**Kit aliran kerja untuk not-just-x:** [`content-agent-kit`](https://github.com/farrashaykar/content-agent-kit) membawa satu idea daripada brief dan penyelidikan ke outline, draf, humanisasi, semakan fakta, QA dan penggunaan semula merentas 12 format dan 11 saluran. Ia menggunakan skill ini sebagai lapisan kualiti, jadi anti-slop, suara dan pengawal fakta ikut serta dalam keseluruhan aliran kandungan.

### Tanpa Node? Salin dan tampal

Anda tidak perlu Node, CLI atau plugin. Buka [`skills/not-just-x/SKILL.md`](skills/not-just-x/SKILL.md), tampal ke TypingMind, ChatGPT, Claude Web atau mana-mana chat yang menerima arahan Markdown, kemudian tampal draf dengan permintaan seperti:

> Semak teks ini untuk AI slop dan tulis semula dengan suara saya. Kekalkan semua nombor, nama, tarikh, qualifier dan kewajiban. Tanya kalau ada fakta yang hilang.

Untuk persediaan boleh guna semula, isi [`examples/brand-voice-template.md`](examples/brand-voice-template.md) dengan dua atau tiga sampel tulisan dan tampal templat itu bersama draf. Laluan Markdown menggunakan peraturan dan pengawal fakta yang sama dengan skrip, tanpa memasang apa-apa.

## Lihat pada suntingan sebenar

<img src="docs/assets/demo.png" alt="Keluaran terminal sebenar check.mjs yang menunjukkan skor slop 92 menjadi 0, perkataan 41 menjadi 25, tiada corak tinggal, satu fakta untuk diperiksa dan satu jurang untuk diisi pengguna." width="100%">

**Sebelum**

> Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators.

**Selepas**

> Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

Jurang di hujung memang disengajakan. Draf tidak menyatakan apa yang diberitahu audiens, jadi skill ini bertanya dan bukannya mengarang.

## Struktur, bukan sekadar tukar perkataan

Tiga suntingan yang mengubah susunan dan aliran, bukan hanya perkataan terlarang. Setiap satu mengekalkan fakta dan qualifier asal.

**1. Kemas kini status: mulakan dengan perubahan**

**Sebelum**

> In today's fast-paced world, our returns process has been undergoing a comprehensive transformation. A number of changes have been implemented across various teams with the aim of improving the overall customer experience. As a result of these efforts, refund time has been reduced from 9 days to 4 days, and the new portal is scheduled to launch on 12 May.

**Selepas**

> The new returns portal launches on 12 May. Refunds now take 4 days instead of 9.

Nota: peristiwa dan tarikh berpindah ke ayat pertama; pembuka kosong dan narasi proses dibuang. Fakta kekal: 9 hari, 4 hari, 12 Mei. Qualifier kekal: tiada "up to", "around" atau "only" ditambah atau dibuang.

**2. Halaman produk: spesifikasi mudah diimbas, had kekal terjaga**

**Sebelum**

> The Trail Bottle is the perfect companion for every adventure. Crafted from stainless steel, it keeps drinks cold for up to 12 hours. Available in Black, Sage and Sand, this premium bottle is leak-proof and priced at just $24.

**Selepas**

> Trail Bottle: stainless steel, keeps drinks cold up to 12 hours, leak-proof lid, Black, Sage or Sand. Only $24.

Nota: ayat menjadi baris spesifikasi dengan harga dan warna di depan. "up to 12 hours" kekal had, bukan "12 hours"; "just $24" memakai pengehad yang sama dengan "Only $24". Tiada bahan, ujian atau jaminan ditambah.

**3. Pengumuman warga: pelaku dan tarikh tersusun**

**Sebelum**

> A new bench was installed in the pocket park on 3 May. The bench was funded by a grant of 1,200 pounds from the town council. Volunteers painted it over one weekend. A thank-you event will be held on 14 June at 4 pm.

**Selepas**

> A new bench went into the pocket park on 3 May. Volunteers painted it over one weekend, paid for by a 1,200 pound town council grant. Thank-you event: 14 June, 4 pm.

Nota: pasif gaya rilis akhbar dan "will be held" menjadi pelaku dan tarikh. Fakta kekal: 3 Mei, 1,200 paun, majlis bandar, sukarelawan, 14 Jun, 4 petang. Tiada nama, petikan atau fakta tambahan muncul.

## Apa yang dilakukannya

| Tugas | Apa yang dilakukannya | Hasilnya |
|---|---|---|
| Kesan | Menandai ayat lemah dengan sebab dan skor 0 hingga 100; setiap mata boleh dijejak kepada peraturan dan ayat | Dapatan yang boleh diperiksa, bukan peratus kotak hitam |
| Ubah | Menyemak, menyunting, menulis daripada nota atau menceritakan semula ayat bergaya mesin sambil mengekalkan ayat bagus, jenaka, tandatangan, perenggan dan register | Teks pada tahap penulisnya sendiri, bukan slanga generik |
| Jaga | Membandingkan nombor, unit, tarikh, nama, petikan, pautan, sitasi, qualifier, had, kewajiban dan hedge sebelum dan selepas | Fakta tepat kekal; fakta hilang menjadi jurang `[isi: ...]`, bukan rekaan |
| Padan dan semak | Memprofilkan suara daripada dua atau tiga sampel, menyemak sitasi dan p-value untuk kertas, serta memisahkan Inggeris, Indonesia dan Mandarin | Profil suara boleh guna semula, semakan kertas dan tiada terjemahan rentas bahasa |

## Apa yang ditangani

Setiap permintaan bermula daripada kontrak universal [core.md](skills/not-just-x/references/core.md), fail bahasa ([english.md](skills/not-just-x/references/language/english.md), [indonesian.md](skills/not-just-x/references/language/indonesian.md), [chinese.md](skills/not-just-x/references/language/chinese.md), [register.md](skills/not-just-x/references/language/register.md), [voice.md](skills/not-just-x/references/language/voice.md), [slang-abbreviations.md](skills/not-just-x/references/language/slang-abbreviations.md)), senarai semak tujuh langkah [hardening.md](skills/not-just-x/references/hardening.md), satu core domain dan fail sub-medium yang paling hampir. [Manifest](skills/not-just-x/references/manifest.json) menyenaraikan 11 domain dan 39 sub-medium, dan `route.mjs` membacanya untuk mencadangkan domain dan sub fail.

| Medium | Status | Sub-medium |
|---|---|---|
| **[Kandungan](skills/not-just-x/references/mediums/content/core.md)** | Sedia | [caption](skills/not-just-x/references/mediums/content/caption.md), [email](skills/not-just-x/references/mediums/content/email.md), [long-form](skills/not-just-x/references/mediums/content/long-form.md), [ads](skills/not-just-x/references/mediums/content/ads.md), [script](skills/not-just-x/references/mediums/content/script.md) |
| **[Produk](skills/not-just-x/references/mediums/product/core.md)** | Sedia | [landing](skills/not-just-x/references/mediums/product/landing.md), [listing](skills/not-just-x/references/mediums/product/listing.md), [pricing-support](skills/not-just-x/references/mediums/product/pricing-support.md) |
| **[Kerjaya](skills/not-just-x/references/mediums/career/core.md)** | Sedia | [cv](skills/not-just-x/references/mediums/career/cv.md), [cover-letter](skills/not-just-x/references/mediums/career/cover-letter.md), [profile](skills/not-just-x/references/mediums/career/profile.md), [reviews](skills/not-just-x/references/mediums/career/reviews.md) |
| **[Akademik](skills/not-just-x/references/mediums/academic/core.md)** | Sedia | [abstract](skills/not-just-x/references/mediums/academic/abstract.md), [paper](skills/not-just-x/references/mediums/academic/paper.md), [citations-stats](skills/not-just-x/references/mediums/academic/citations-stats.md) |
| **[Kod](skills/not-just-x/references/mediums/code/core.md)** | Sedia | [comments](skills/not-just-x/references/mediums/code/comments.md), [commits-pr](skills/not-just-x/references/mediums/code/commits-pr.md), [readme-docs](skills/not-just-x/references/mediums/code/readme-docs.md), [errors-logs](skills/not-just-x/references/mediums/code/errors-logs.md) |
| **[UI/UX](skills/not-just-x/references/mediums/ux/core.md)** | Beta | [errors](skills/not-just-x/references/mediums/ux/errors.md), [microcopy](skills/not-just-x/references/mediums/ux/microcopy.md), [notifications-a11y](skills/not-just-x/references/mediums/ux/notifications-a11y.md) |
| **[Dokumentasi](skills/not-just-x/references/mediums/docs/core.md)** | Beta | [readme-api](skills/not-just-x/references/mediums/docs/readme-api.md), [runbook-adr](skills/not-just-x/references/mediums/docs/runbook-adr.md), [changelog-release](skills/not-just-x/references/mediums/docs/changelog-release.md), [guide](skills/not-just-x/references/mediums/docs/guide.md) |
| **[Prompt](skills/not-just-x/references/mediums/prompt/core.md)** | Beta | [system](skills/not-just-x/references/mediums/prompt/system.md), [tools](skills/not-just-x/references/mediums/prompt/tools.md), [rag-structured](skills/not-just-x/references/mediums/prompt/rag-structured.md) |
| **[Data](skills/not-just-x/references/mediums/data/core.md)** | Beta | [dashboard](skills/not-just-x/references/mediums/data/dashboard.md), [charts](skills/not-just-x/references/mediums/data/charts.md), [metrics-dictionary](skills/not-just-x/references/mediums/data/metrics-dictionary.md) |
| **[Pendidikan](skills/not-just-x/references/mediums/education/core.md)** | Beta | [feedback](skills/not-just-x/references/mediums/education/feedback.md), [rubric-lesson](skills/not-just-x/references/mediums/education/rubric-lesson.md), [quiz](skills/not-just-x/references/mediums/education/quiz.md) |
| **[Formal](skills/not-just-x/references/mediums/formal/core.md)** | Beta | [letters](skills/not-just-x/references/mediums/formal/letters.md), [notices](skills/not-just-x/references/mediums/formal/notices.md), [policy-sop](skills/not-just-x/references/mediums/formal/policy-sop.md), [speech](skills/not-just-x/references/mediums/formal/speech.md) |

## Pemasangan

Plugin Claude Code:

```
claude plugin marketplace add farrashaykar/not-just-x
claude plugin install not-just-x@not-just-x
```

Untuk ejen lain, salin folder [`skills/not-just-x`](skills/not-just-x) ke folder skill ejen anda, contohnya `.claude/skills/`, `.opencode/skills/` atau `.agents/skills/`. Skill ini hanya `SKILL.md`, rujukan Markdown dan skrip Node, jadi mana-mana ejen yang membaca skill boleh menggunakannya. Skrip memerlukan Node 20 atau lebih baharu tanpa pakej tambahan. Tanpa Node, skill masih boleh digunakan melalui fail rujukannya.

**Sentiasa terkini.** Dalam Claude Code, hidupkan auto-update untuk marketplace `not-just-x` dalam `/plugin` (Marketplaces), atau jalankan `claude plugin marketplace update not-just-x` kemudian `claude plugin update not-just-x`. Dalam folder skill yang disalin, `node scripts/update.mjs` menyemak siaran baharu di GitHub dan `--apply` mengemas kininya di tempat; dalam klon git, `git pull` juga berfungsi. Siaran disenaraikan dalam [CHANGELOG.md](CHANGELOG.md).

Skrip juga boleh dijalankan terus:

```
node skills/not-just-x/scripts/slop.mjs draft.md
node skills/not-just-x/scripts/check.mjs --start draft.md
node skills/not-just-x/scripts/check.mjs draft.md
node skills/not-just-x/scripts/facts.mjs before.md after.md
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
node skills/not-just-x/scripts/route.mjs "bikinin caption ig"
```

### Kotak alat

| Alat | Kegunaan |
|---|---|
| [`slop.mjs`](skills/not-just-x/scripts/slop.mjs) | Skor dan dapatan untuk satu teks; `--json` dan `--fail-on` |
| [`check.mjs`](skills/not-just-x/scripts/check.mjs) | Perbandingan sebelum/selepas dengan fakta, jurang dan corak baharu; satu laporan setiap fail untuk beberapa fail |
| [`facts.mjs`](skills/not-just-x/scripts/facts.mjs) | Nombor, tarikh, nama, petikan, qualifier, kewajiban dan hedge yang berubah antara versi |
| [`voice.mjs`](skills/not-just-x/scripts/voice.mjs) | Profil suara daripada dua atau tiga sampel |
| [`paper.mjs`](skills/not-just-x/scripts/paper.mjs) | Semakan sitasi, p-value dan peratusan; carian DOI pilihan |
| [`route.mjs`](skills/not-just-x/scripts/route.mjs) | Mencadangkan core domain dan sub-medium daripada permintaan |
| [Pelayan MCP](tools/mcp-server.mjs) | Enam alat melalui stdio untuk klien MCP; lihat [MCP.md](docs/MCP.md) |
| [GitHub Action](action.yml) | Menyemak dokumen dan teks UI yang berubah; lihat [ACTION.md](docs/ACTION.md) |

`check.mjs` dan `slop.mjs` juga menerima `--fail-on <skor>`, `--lang <en|id|zh>` dan `--stdin`; `check.mjs` menerima tiga fail atau lebih sebagai kelompok dengan satu laporan setiap fail (`--json` mengembalikan array), memilih mod kod setiap fail, dan dengan `--fail-on` keluar dengan kod 2 jika mana-mana fail berskor mencapai ambang. Fail `.notjustx.json` dalam direktori kerja atau induknya boleh menetapkan `mode`, `lang` dan `failOn`.

Untuk GitHub Actions, tindakan komposit dalam [docs/ACTION.md](docs/ACTION.md) menyemak dokumen dan teks UI yang berubah serta gagal pada skor yang dipilih; pembantu yang sama boleh digunakan sebagai semakan pre-commit tempatan.

Semuanya berjalan di komputer anda. Hanya `paper.mjs --lookup` (menghantar DOI) dan `scripts/update.mjs` (menyemak siaran baharu di GitHub) yang menggunakan rangkaian. Anda juga boleh bertanya dengan cara anda sendiri:

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## Cara ia berfungsi

Skill ini mula-mula menentukan sama ada anda mahu semakan, suntingan, teks baharu daripada nota atau padanan suara. Ia memuatkan rujukan bahasa dan medium yang sesuai, menggunakan peraturan deterministik jika Node tersedia, kemudian membuat pas kedua untuk perkara yang rosak akibat suntingan: fakta atau qualifier yang hilang, jenaka atau penutup yang terpadam, perenggan yang digabung, perkataan yang menjadi tawar, peralihan register atau deretan ayat pendek yang kaku. Butiran lanjut ada di [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Seberapa baik ia berfungsi

### Ringkasan penilaian

| Penilaian | Skop | Keputusan terkini | Butiran |
|---|---|---|---|
| Ujian unit dan peraturan | `tests/`, tanpa model | 243 ujian lulus | `npm test` |
| Kes pencetus | 20 prompt (10 harus bermula, 10 harus senyap) | Claude Code 20/20, OpenCode lalai 20/20 | [docs/MODELS.md](docs/MODELS.md) |
| Kes tingkah laku | 61 kes (29 Inggeris, 29 Indonesia, 3 Mandarin beta) | Claude Code: 22/29 bersih Inggeris dan 22/29 Indonesia, 96% semakan lulus dalam kedua-duanya, 3/3 Mandarin beta; matriks 46 kes OpenCode lalai terdahulu 99% / 94%; jalankan semula 61 kes OpenCode masih menunggu | [docs/MODELS.md](docs/MODELS.md) |
| Perbandingan rakan | 24 tugasan held-out, 7 arm Inggeris dan 9 arm Indonesia, 3 bacaan hakim | mean rank `not-just-x` 4.3/7 Inggeris dan 4.6/9 Indonesia; fakta 100% / 99% | [evals/compare/RESULTS.md](evals/compare/RESULTS.md) |
| Penanda aras pengesan | 7 pengesan terbuka, ambang amaran palsu 5% | greyscope 96.0% pada 5% FPR (AUC 0.991); desklib dijalankan semula pada set baharu: 41.7% ke 8.3% sebelum/selepas (12 pasangan); pengesan lebih besar perlu GPU | [evals/detectors/README.md](evals/detectors/README.md) |
| Matriks model dan harness | Claude Code, OpenCode, 7 model | keputusan pencetus dan tingkah laku setiap model | [docs/MODELS.md](docs/MODELS.md) |
| Eksperimen routing dan classifier | router BM25, classifier TF-IDF | router digunakan sebagai pembantu pilihan; classifier ditolak selepas audit confound | [experiments/README.md](experiments/README.md) |

### Perbandingan rakan

Perbandingan menggunakan 24 draf held-out, 12 bahasa Inggeris dan 12 bahasa Indonesia. Prompt biasa, not-just-x dan skill rakan menyunting setiap draf, dan hakim yang tidak tahu arm mana menghasilkan versi mana memberi kedudukan setiap versi tiga kali. Ini larian 28 Disember 2026 dengan editor `deepseek/deepseek-v4.1-flash-1214` dan hakim `deepseek/deepseek-v4.1-flash-1214`.

| Arm Inggeris | Purata kedudukan | Arm Indonesia | Purata kedudukan |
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

`not-just-x` mengekalkan 100% fakta tersenarai dalam bahasa Inggeris dan 99% dalam bahasa Indonesia, dengan 0.0 pernyataan ditambah setiap teks dan 0.2 pernyataan diubah dalam bahasa Inggeris, 0.0 dalam bahasa Indonesia. Skor terkuatnya ialah kejelasan (4.5/5 Inggeris, 4.9/5 Indonesia) dan mengekalkan makna (4.5/5 Inggeris, 4.3/5 Indonesia). Prompt biasa lebih ke hadapan dalam bahasa Inggeris (4.2 berbanding 4.3); dalam bahasa Indonesia not-just-x berada di tempat keempat daripada sembilan arm. Jadual penuh, selang dan sebab hakim ada di [evals/compare/RESULTS.md](evals/compare/RESULTS.md). Ringkasan ada di [docs/BENCHMARKS.md](docs/BENCHMARKS.md).

Skill ini telah berubah sejak larian itu melalui penalaan pada practice set berasingan, yang tidak pernah dikira sebagai keputusan rasmi, dan fail rujukannya telah disusun semula selepas itu.

### Pengesan

Pengesan ialah ukuran sekunder, bukan bukti siapa penulisnya. Bahagian teks melebihi ambang ralat palsu 5% setiap pengesan:

| Pengesan | Set teks | Sebelum | Selepas not-just-x | Prompt kosong |
|---|---|---|---|---|
| desklib | 96 teks baharu | 41.7% | 8.3% | 25.0% |
| desklib | 84 teks terdahulu | 41.7% | 25.0% | 33.3% |
| tropa-mini | 84 teks terdahulu | 50.0% | 41.7% | 33.3% |
| greyscope | 84 teks terdahulu | 91.7% | 83.3% | 83.3% |
| vanguard (held out) | 84 teks terdahulu | 83.3% | 83.3% | 75.0% |

Desklib dijalankan semula di CPU pada 96 teks bahasa Inggeris perbandingan held-out 28 Disember: empat daripada 12 pasangan turun melepasi ambang dan tiada yang naik (McNemar tepat p=0.125), perubahan skor median -4.14 (interval 95% -5.57 hingga -2.83). Pengesan Inggeris yang lebih besar berjalan pada perbandingan 84 teks terdahulu dan masih memerlukan GPU untuk set baharu. Kalibrasi bahasa Inggeris pada 200 teks manusia dan 200 teks mesin menemukan greyscope 96.0% pada 5% ralat palsu (AUC 0.991), tropa-mini 80.0% (0.945), vanguard 69.5% (0.896, held out), desklib 56.5% (0.870) dan fast-detectgpt 12.0% (0.533, tidak dipakai dalam sebelum/selepas). Tiada pengesan Indonesia mencapai ambang 50%; indobert-platina menemukan 39.5% dan saksara 27.0% pada 5% ralat palsu. Jadual penuh dan had ada di [evals/detectors/README.md](evals/detectors/README.md).

### Model dan harness yang telah diuji

Skill ini telah diuji dalam Claude Code (`claude-sonnet-5-6`) dan dalam OpenCode (`deepseek-v4.1-flash-1214`, `kimi-k3`, `deepseek-v4-pro`, `particle-1:free`, `flint-v1.1:free`, `intellect-4:free`). Pada suite cetusan 20 prompt, Claude Code dan model lalai OpenCode kedua-duanya lulus 20/20. Pada suite tingkah laku 61 kes (29 Inggeris, 29 Indonesia, 3 Mandarin beta), larian Claude Code pada fail 0.19.0 mendapat 22/29 larian bersih Inggeris dan 22/29 larian bersih Indonesia, 96% semakan lulus dalam kedua-dua bahasa, dan 3/3 larian bersih Mandarin beta (28/28 semakan); empat jawapan tidak memanggil skill (commit-message-id, detector-en, marketplace-en, slang-ambiguous-zh). Baris OpenCode lalai masih daripada suite 46 kes terdahulu (99% Inggeris / 94% Indonesia); jalankan semula 61 kes OpenCode masih menunggu. Nombor dan kegagalan penuh ada di [docs/MODELS.md](docs/MODELS.md).

## Data dan bukti

Teks yang boleh dikongsi di `data/texts/` mengandungi 1,057 teks manusia dan 1,592 teks mesin dalam bahasa Inggeris, serta 1,751 teks manusia dan 232 teks mesin dalam bahasa Indonesia: kewartawanan manusia, Wikipedia, blog, perbincangan Wikipedia 2022 hingga 2026, ulasan IndoNLU yang dikurasi, 29 transkrip spoken Karya dan teks mesin merentas genre. Setiap sumber dan lesennya disenaraikan di [data/README.md](data/README.md).

Bilangan peraturannya 131, terdiri daripada 19 dikongsi, 44 bahasa Inggeris, 35 bahasa Indonesia dan 33 bahasa Mandarin. Mandarin masih beta: peraturannya diuji pada 12 draf fokus dan contoh masing-masing, tetapi belum ada korpus Mandarin dan senarainya masih berkembang. Rujukannya ialah core universal, fail bahasa dan 11 domain dengan 39 sub-medium, semuanya disenaraikan dalam `references/manifest.json`. Pada teks held-out skor mencapai AUC 0.795 dalam bahasa Inggeris dan 0.920 dalam bahasa Indonesia. Jadual setiap peraturan ada di [docs/evidence.md](docs/evidence.md). Suite ujian mempunyai 243 ujian dan berjalan di Linux dan Windows melalui CI; macOS berjalan dalam aliran kerja manual sementara kapasiti runner macOS GitHub pulih.

## Peta jalan

| Fasa | Fokus | Status |
|---|---|---|
| 0 | Rebrand, visual README, kebersihan repo, rilis | Selesai |
| 1 | Kuatkan Content, Product, Career, Academic, Code dan kebolehpercayaan penilaian | Sedang berjalan |
| 2 | Medium baharu: UI/UX, Docs, Prompts | Beta |
| 3 | Medium baharu: Data, Education, Formal | Beta |
| 4 | Pakej CLI, GitHub Action, pelayan MCP, berbilang bahasa | Berterusan |

Pelan terperinci ada di [docs/ROADMAP.md](docs/ROADMAP.md).

## Apa yang tidak boleh dilakukannya

| Had | Maksudnya |
|---|---|
| Tidak membuktikan siapa yang menulis teks | Skor mengira kebiasaan. Manusia juga mempunyai sebahagian kebiasaan ini, dan teks mesin yang kemas mempunyai sedikit. Jangan gunakannya untuk menuduh pelajar atau pemohon. |
| Tidak menjamin lulus pengesan AI | Kami menguji pengesan dan menerbitkan apa yang ditemui, tetapi kami tidak menyetel skill untuk pengesan. |
| Tidak tahu cerita anda | Jika butiran tiada, ia bertanya atau meninggalkan jurang. Nota tipis menghasilkan teks pendek. |
| Tidak menggantikan bacaan anda | Bandingkan faktanya sendiri sebelum sesuatu yang penting diterbitkan. |
| Kurang terbukti dalam teks kasual | Teks kasual manusia yang lesennya boleh dikongsi masih sedikit. Lihat [data/README.md](data/README.md). |

Jika kampus atau jurnal anda meminta anda menyatakan penggunaan AI, nyatakan. Skill ini tidak pernah memadam nota seperti itu.

## Dalam repositori ini

| Folder | Kandungannya |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | Skill: arahan, rujukan mengikut bahasa dan medium, peraturan, skrip |
| [data](data/README.md) | Teks manusia dan mesin dalam bahasa Inggeris dan Indonesia (belum ada korpus Mandarin), dengan lesen setiap sumber |
| [examples](examples/brand-voice-template.md) | Templat suara jenama siap diisi untuk aliran salin-tampal tanpa Node |
| [docs](docs/ROADMAP.md) | Peta jalan, seni bina, penanda aras, bukti, FAQ dan aset |
| [evals](evals/README.md) | Kes tingkah laku dan pencetus, perbandingan dengan skill lain, penanda aras pengesan |
| [tests](tests) | Semakan tanpa model; setiap peraturan membawa contohnya sendiri |
| [tools](tools) | Pengambilan data, penjanaan, pengukuran, metadata repositori, routing, kemas kini dan penjanaan visual |
| [agents](agents/social-data-curator.md) | Aliran subagent untuk mengumpul dan mengurasi data media sosial yang lesennya jelas |
| [experiments](experiments/README.md) | Eksperimen classifier dan retrieval rujukan, dengan skrip dan keputusan |

## Menyumbang

Laporan amaran palsu paling membantu: hantar ayat itu dan sebab ia sudah cukup baik. Idea peraturan, contoh baharu, data dengan lesen jelas dan rujukan medium baharu amat dialu-alukan. Baca [CONTRIBUTING.md](CONTRIBUTING.md) dahulu. Laporan keselamatan melalui [SECURITY.md](SECURITY.md).

## Lesen dan kredit

Kod dan arahan berada di bawah [lesen MIT](LICENSE). Teks dalam `data/` mengekalkan lesen sumbernya. [CREDITS.md](CREDITS.md) menyenaraikan skill, kertas dan set data yang menjadi sumber pembelajaran projek ini. Metadata sitasi ada di [CITATION.cff](CITATION.cff).
