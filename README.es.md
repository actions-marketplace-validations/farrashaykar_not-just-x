<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x: anti-slop y humanizer para todos los medios" width="100%">
</p>

<p align="center">
  <a href="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml"><img src="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml/badge.svg" alt="tests"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="Licencia: MIT"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 o superior"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="Sin dependencias">
  <a href="#quÃ©-cubre"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID%20%7C%20ZH-7c3aed.svg" alt="InglÃ©s, indonesio y chino mandarÃ­n"></a>
  <a href="#instalaciÃ³n"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Plugin de Claude Code"></a>
  <a href="https://toolindex.org/tools/not-just-x/"><img src="https://toolindex.org/badges/not-just-x.svg" alt="Listed in ToolIndex"></a>
  <a href="https://clawhub.ai/farrashaykar/skills/not-just-x"><img src="https://img.shields.io/badge/ClawHub-listed-ff6a3d.svg" alt="ClawHub"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.5.3-0f172a.svg" alt="versiÃ³n 0.5.3"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="Se aceptan PR"></a>
</p>

<p align="center">
  <a href="README.md">English</a> &middot; <a href="README.id.md">Bahasa Indonesia</a> &middot; <a href="README.ms.md">Bahasa Melayu</a> &middot; <strong>EspaÃ±ol</strong> &middot; <a href="README.ja.md">æ—¥æœ¬èªž</a> &middot; <a href="README.zh.md">ç®€ä½“ä¸­æ–‡</a>
</p>

# not-just-x

Una skill anti-slop y humanizer para todos los medios, en inglÃ©s, indonesio y chino mandarÃ­n.

Encuentra los hÃ¡bitos que hacen que un texto suene hecho por una mÃ¡quina, explica por quÃ© y lo reescribe para que se lea como lo escribirÃ­a una persona cuidadosa. Los hechos quedan intactos. Funciona con prosa, captions, pÃ¡ginas de producto, documentos de carrera, papers, comentarios de cÃ³digo y textos de desarrollo, cadenas de UI, documentaciÃ³n, prompts y narraciones de datos. Una carpeta de skill, referencias en Markdown, pequeÃ±os scripts de Node y cero dependencias.

El nombre viene de la frase que todo modelo adora: "It's not just X, it's Y."

**No necesitas un modelo de frontera para evitar el AI slop o escribir como una persona.** Las reglas, comprobaciones y guÃ­as de reescritura estÃ¡n en archivos de texto y scripts pequeÃ±os, asÃ­ que funcionan con el modelo que ya usas.

## MÃ­ralo en una ediciÃ³n real

<img src="docs/assets/demo.png" alt="Salida real de terminal de check.mjs: puntaje de slop de 92 a 0, palabras de 41 a 25, sin patrones conocidos, un hecho por revisar y un hueco para completar." width="100%">

**Antes**

> Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators.

**DespuÃ©s**

> Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

El hueco del final es intencional. El borrador no dice quÃ© le contÃ³ la audiencia, asÃ­ que la skill pregunta en lugar de inventarlo.

## QuÃ© hace

**Detecta.** Marca las frases dÃ©biles con razones y da un puntaje de slop de 0 a 100. Cada punto se puede rastrear hasta una regla y una frase.

**Transforma.** Revisa, edita, escribe desde notas o vuelve a contar frases con forma de mÃ¡quina, conservando las buenas lÃ­neas del autor, sus chistes, despedidas, saltos de pÃ¡rrafo y registro.

**Protege.** Compara nÃºmeros, unidades, fechas, nombres, citas, enlaces, referencias y matices antes y despuÃ©s. Los hechos que faltan se convierten en huecos `[fill in: ...]`, no en invenciones.

**Ajusta y revisa.** Crea un perfil de voz a partir de dos o tres muestras, revisa citas y valores p en papers, y trata el inglÃ©s, el indonesio y el chino mandarÃ­n por separado en lugar de traducir uno del otro.

## QuÃ© cubre

Cada solicitud parte del contrato universal [core.md](skills/not-just-x/references/core.md), los archivos de idioma ([english.md](skills/not-just-x/references/language/english.md), [indonesian.md](skills/not-just-x/references/language/indonesian.md), [chinese.md](skills/not-just-x/references/language/chinese.md), [register.md](skills/not-just-x/references/language/register.md), [voice.md](skills/not-just-x/references/language/voice.md)), un core de dominio y el archivo de submedio mÃ¡s cercano. El [manifest](skills/not-just-x/references/manifest.json) lista los 11 dominios y 36 submedios, y `route.mjs` lo lee para sugerir un dominio y un archivo de submedio.

| Medio | Estado | Submedios |
|---|---|---|
| **[Contenido](skills/not-just-x/references/mediums/content/core.md)** | Listo | [caption](skills/not-just-x/references/mediums/content/caption.md), [email](skills/not-just-x/references/mediums/content/email.md), [long-form](skills/not-just-x/references/mediums/content/long-form.md), [ads](skills/not-just-x/references/mediums/content/ads.md) |
| **[Producto](skills/not-just-x/references/mediums/product/core.md)** | Listo | [landing](skills/not-just-x/references/mediums/product/landing.md), [listing](skills/not-just-x/references/mediums/product/listing.md), [pricing-support](skills/not-just-x/references/mediums/product/pricing-support.md) |
| **[Carrera](skills/not-just-x/references/mediums/career/core.md)** | Listo | [cv](skills/not-just-x/references/mediums/career/cv.md), [cover-letter](skills/not-just-x/references/mediums/career/cover-letter.md), [profile](skills/not-just-x/references/mediums/career/profile.md), [reviews](skills/not-just-x/references/mediums/career/reviews.md) |
| **[AcadÃ©mico](skills/not-just-x/references/mediums/academic/core.md)** | Listo | [abstract](skills/not-just-x/references/mediums/academic/abstract.md), [paper](skills/not-just-x/references/mediums/academic/paper.md), [citations-stats](skills/not-just-x/references/mediums/academic/citations-stats.md) |
| **[CÃ³digo](skills/not-just-x/references/mediums/code/core.md)** | Listo | [comments](skills/not-just-x/references/mediums/code/comments.md), [commits-pr](skills/not-just-x/references/mediums/code/commits-pr.md), [readme-docs](skills/not-just-x/references/mediums/code/readme-docs.md), [errors-logs](skills/not-just-x/references/mediums/code/errors-logs.md) |
| **[UI/UX](skills/not-just-x/references/mediums/ux/core.md)** | Beta | [errors](skills/not-just-x/references/mediums/ux/errors.md), [microcopy](skills/not-just-x/references/mediums/ux/microcopy.md), [notifications-a11y](skills/not-just-x/references/mediums/ux/notifications-a11y.md) |
| **[Docs](skills/not-just-x/references/mediums/docs/core.md)** | Beta | [readme-api](skills/not-just-x/references/mediums/docs/readme-api.md), [runbook-adr](skills/not-just-x/references/mediums/docs/runbook-adr.md), [changelog-release](skills/not-just-x/references/mediums/docs/changelog-release.md) |
| **[Prompts](skills/not-just-x/references/mediums/prompt/core.md)** | Beta | [system](skills/not-just-x/references/mediums/prompt/system.md), [tools](skills/not-just-x/references/mediums/prompt/tools.md), [rag-structured](skills/not-just-x/references/mediums/prompt/rag-structured.md) |
| **[Datos](skills/not-just-x/references/mediums/data/core.md)** | Beta | [dashboard](skills/not-just-x/references/mediums/data/dashboard.md), [charts](skills/not-just-x/references/mediums/data/charts.md), [metrics-dictionary](skills/not-just-x/references/mediums/data/metrics-dictionary.md) |
| **[EducaciÃ³n](skills/not-just-x/references/mediums/education/core.md)** | Beta | [feedback](skills/not-just-x/references/mediums/education/feedback.md), [rubric-lesson](skills/not-just-x/references/mediums/education/rubric-lesson.md), [quiz](skills/not-just-x/references/mediums/education/quiz.md) |
| **[Formal](skills/not-just-x/references/mediums/formal/core.md)** | Beta | [letters](skills/not-just-x/references/mediums/formal/letters.md), [notices](skills/not-just-x/references/mediums/formal/notices.md), [policy-sop](skills/not-just-x/references/mediums/formal/policy-sop.md) |

## InstalaciÃ³n

Plugin de Claude Code:

```
claude plugin marketplace add farrashaykar/not-just-x
claude plugin install not-just-x@not-just-x
```

Para otros agentes, copia la carpeta [`skills/not-just-x`](skills/not-just-x) a la carpeta de skills de tu agente, por ejemplo `.claude/skills/`, `.opencode/skills/` o `.agents/skills/`. La skill es solo `SKILL.md`, referencias Markdown y scripts de Node, asÃ­ que cualquier agente que lea skills puede usarla. Los scripts necesitan Node 20 o superior y ningÃºn paquete. Sin Node, la skill sigue funcionando con sus archivos de referencia.

**Mantente al dÃ­a.** En Claude Code, activa la actualizaciÃ³n automÃ¡tica del marketplace `not-just-x` en `/plugin` (Marketplaces), o ejecuta `claude plugin marketplace update not-just-x` y despuÃ©s `claude plugin update not-just-x`. En una carpeta de skill copiada, `node scripts/update.mjs` busca una versiÃ³n mÃ¡s nueva en GitHub y `--apply` la actualiza en el sitio; en un clon de git, `git pull` tambiÃ©n funciona. Las versiones estÃ¡n en [CHANGELOG.md](CHANGELOG.md).

Los scripts tambiÃ©n se pueden ejecutar directamente:

```
node skills/not-just-x/scripts/slop.mjs draft.md
node skills/not-just-x/scripts/check.mjs --start draft.md
node skills/not-just-x/scripts/check.mjs draft.md
node skills/not-just-x/scripts/facts.mjs before.md after.md
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
node skills/not-just-x/scripts/route.mjs "bikinin caption ig"
```

Todo se ejecuta en tu computadora. Solo `paper.mjs --lookup` (envÃ­a el DOI) y `scripts/update.mjs` (busca una versiÃ³n nueva en GitHub) usan la red. TambiÃ©n puedes pedirlo con tus propias palabras:

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## CÃ³mo funciona

La skill primero decide si quieres una revisiÃ³n, una ediciÃ³n, un texto nuevo a partir de notas o un ajuste de voz. Carga la referencia del idioma y del medio que corresponde, usa reglas deterministas cuando Node estÃ¡ disponible y luego hace una segunda pasada para revisar lo que la ediciÃ³n puede romper: un hecho o matiz perdido, un chiste o despedida eliminada, pÃ¡rrafos fusionados, palabras mÃ¡s planas, un cambio de registro o una seguidilla de frases cortas y rÃ­gidas. MÃ¡s detalle en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## QuÃ© tan bien funciona

### Resumen de evaluaciÃ³n

| EvaluaciÃ³n | Alcance | Ãšltimo resultado | Detalles |
|---|---|---|---|
| Pruebas unitarias y de reglas | `tests/`, sin modelo | 199 pruebas pasan | `npm test` |
| Casos de activaciÃ³n | 20 prompts (10 deben activar, 10 deben callar) | Claude Code 20/20, OpenCode predeterminado 20/20 | [docs/MODELS.md](docs/MODELS.md) |
| Casos de comportamiento | 46 casos (23 inglÃ©s, 23 indonesio) | Comprobaciones superadas: Claude Code 98% inglÃ©s / 96% indonesio, OpenCode predeterminado 99% / 94% | [docs/MODELS.md](docs/MODELS.md) |
| ComparaciÃ³n con pares | 24 tareas reservadas, 7 brazos en inglÃ©s y 9 en indonesio, 3 lecturas del juez | puesto medio de `not-just-x` 4.3/7 inglÃ©s y 4.6/9 indonesio; hechos conservados 100% / 99% | [evals/compare/RESULTS.md](evals/compare/RESULTS.md) |
| Benchmark de detectores | 7 detectores abiertos, umbral de 5% de falsos positivos | greyscope 96.0% con 5% FPR (AUC 0.991); tabla antes/despuÃ©s de la corrida anterior con Claude Code, nueva corrida pendiente | [evals/detectors/README.md](evals/detectors/README.md) |
| Matriz de modelos y harness | Claude Code, OpenCode, 7 modelos | resultados de activaciÃ³n y comportamiento por modelo | [docs/MODELS.md](docs/MODELS.md) |
| Experimentos de routing y clasificador | router BM25, clasificador TF-IDF | router aplicado como ayuda opcional; clasificador rechazado tras la auditorÃ­a de confusiÃ³n | [experiments/README.md](experiments/README.md) |

### ComparaciÃ³n con pares

La comparaciÃ³n usÃ³ 24 borradores reservados, 12 en inglÃ©s y 12 en indonesio. Un prompt simple, not-just-x y las skills pares editaron cada borrador, y un juez que no sabÃ­a quÃ© brazo habÃ­a hecho cada versiÃ³n las ordenÃ³ tres veces. Esta es la corrida del 28 de diciembre de 2026 con editor `deepseek/deepseek-v4.1-flash-1214` y juez `deepseek/deepseek-v4.1-flash-1214`.

| Brazo en inglÃ©s | Puesto medio | Brazo en indonesio | Puesto medio |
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

`not-just-x` conservÃ³ el 100% de los hechos listados en inglÃ©s y el 99% en indonesio, con 0.0 afirmaciones aÃ±adidas por texto y 0.2 afirmaciones cambiadas en inglÃ©s, 0.0 en indonesio. Sus mejores puntajes fueron claridad (4.5/5 en inglÃ©s, 4.9/5 en indonesio) y conservar el significado (4.5/5 en inglÃ©s, 4.3/5 en indonesio). El prompt simple quedÃ³ delante en inglÃ©s (4.2 frente a 4.3); en indonesio not-just-x fue cuarto de nueve brazos. Las tablas completas, intervalos y razones del juez estÃ¡n en [evals/compare/RESULTS.md](evals/compare/RESULTS.md). Un resumen estÃ¡ en [docs/BENCHMARKS.md](docs/BENCHMARKS.md).

La skill ha cambiado desde esa corrida mediante ajustes en un practice set separado, que nunca cuenta como resultado, y sus archivos de referencia se reorganizaron despuÃ©s.

### Detectores

Los detectores son una medida secundaria, no una prueba de autorÃ­a. En los 84 textos en inglÃ©s de la comparaciÃ³n anterior con Claude Code, la proporciÃ³n por encima de cada umbral se moviÃ³ asÃ­:

| Detector | Antes | DespuÃ©s de not-just-x |
|---|---|---|
| desklib | 41.7% | 25.0% |
| tropa-mini | 50.0% | 41.7% |
| greyscope | 91.7% | 83.3% |
| vanguard (held out) | 83.3% | 83.3% |

La calibraciÃ³n en inglÃ©s con 200 textos humanos y 200 de mÃ¡quina encontrÃ³ greyscope 96.0% con 5% de falsos positivos (AUC 0.991), tropa-mini 80.0% (0.945), desklib 56.5% (0.870) y fast-detectgpt 12.0% (0.533, fuera de antes/despuÃ©s). NingÃºn detector en indonesio alcanzÃ³ el umbral del 50%. Las tablas completas y los lÃ­mites estÃ¡n en [evals/detectors/README.md](evals/detectors/README.md).

### Modelos y harness probados

La skill se ha probado en Claude Code (`claude-sonnet-5-6`) y en OpenCode (`deepseek-v4.1-flash-1214`, `kimi-k3`, `deepseek-v4-pro`, `particle-1:free`, `flint-v1.1:free`, `intellect-4:free`). En la suite de activaciÃ³n de 20 prompts, Claude Code y el modelo predeterminado de OpenCode pasaron 20/20. En la suite de comportamiento de 46 casos, las comprobaciones pasaron el 98% en inglÃ©s y el 96% en indonesio con Claude Code, y el 99% en inglÃ©s y el 94% en indonesio con el modelo predeterminado de OpenCode. Las cifras completas y los fallos estÃ¡n en [docs/MODELS.md](docs/MODELS.md).

## Datos y evidencia

Los textos compartibles en `data/texts/` reÃºnen 1,057 textos humanos y 1,592 de mÃ¡quina en inglÃ©s, y 1,408 humanos y 232 de mÃ¡quina en indonesio: periodismo humano, Wikipedia, blogs, discusiones, reseÃ±as curadas de IndoNLU y textos de mÃ¡quina de varios gÃ©neros. Cada fuente y licencia estÃ¡ en [data/README.md](data/README.md).

Las reglas son 109: 19 compartidas, 44 de inglÃ©s, 35 de indonesio y 11 de chino mandarÃ­n. Las referencias son un core universal, archivos de idioma y 11 dominios con 36 submedios, todos en `references/manifest.json`. En textos reservados el puntaje alcanza AUC 0.795 en inglÃ©s y 0.919 en indonesio. Las tablas por regla estÃ¡n en [docs/evidence.md](docs/evidence.md). La suite tiene 199 pruebas y corre en Linux, Windows y macOS con CI.

## Hoja de ruta

| Fase | Enfoque | Estado |
|---|---|---|
| 0 | Rebranding, visuales del README, higiene del repo, release | Hecho |
| 1 | Fortalecer Content, Product, Career, Academic, Code y la fiabilidad de la evaluaciÃ³n | En curso |
| 2 | Nuevos medios: UI/UX, Docs, Prompts | Beta |
| 3 | Nuevos medios: Data, Education, Formal | Beta |
| 4 | Paquete CLI, GitHub Action, servidor MCP, multilingÃ¼e | Continuo |

El plan detallado estÃ¡ en [docs/ROADMAP.md](docs/ROADMAP.md).

## Lo que no puede hacer

| LÃ­mite | QuÃ© significa |
|---|---|
| No prueba quiÃ©n escribiÃ³ un texto | El puntaje cuenta hÃ¡bitos. Las personas tambiÃ©n tienen algunos, y el texto de mÃ¡quina cuidadoso tiene pocos. No lo uses para acusar a un estudiante o postulante. |
| No garantiza pasar un detector de IA | Probamos detectores y publicamos lo que encontramos, pero no ajustamos la skill a ellos. |
| No conoce tu historia | Si falta un detalle, pregunta o deja un hueco. Notas escasas producen un texto corto. |
| No reemplaza tu lectura | Compara los hechos tÃº mismo antes de publicar algo importante. |
| EstÃ¡ menos probado en texto casual | Tenemos pocos textos casuales humanos con licencia que permita compartirlos. Mira [data/README.md](data/README.md). |

Si tu universidad o revista te pide declarar que usaste IA, dilo. La skill nunca borra esa nota.

## En este repositorio

| Carpeta | QuÃ© contiene |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | La skill: instrucciones, referencias por idioma y medio, reglas, scripts |
| [data](data/README.md) | Textos humanos y de mÃ¡quina en inglÃ©s e indonesio (aÃºn sin corpus de mandarÃ­n), con la licencia de cada fuente |
| [docs](docs/ROADMAP.md) | Hoja de ruta, arquitectura, benchmarks, evidencia, FAQ y recursos |
| [evals](evals/README.md) | Casos de comportamiento y activaciÃ³n, comparaciÃ³n con otras skills, benchmark de detectores |
| [tests](tests) | Pruebas sin modelo; cada regla trae sus propios ejemplos |
| [tools](tools) | ObtenciÃ³n de datos, generaciÃ³n, mediciÃ³n, metadatos del repositorio, routing, actualizaciones y visuales |
| [agents](agents/social-data-curator.md) | Flujo de subagente para recopilar y curar datos de redes sociales con licencia clara |
| [experiments](experiments/README.md) | Experimentos de clasificador y recuperaciÃ³n de referencias, con scripts y resultados |

## Contribuir

Los reportes de falsos positivos ayudan mÃ¡s: envÃ­a la frase y por quÃ© estÃ¡ bien. Se aceptan ideas de reglas, ejemplos nuevos, datos con licencia clara y referencias de nuevos medios. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md). Los reportes de seguridad van por [SECURITY.md](SECURITY.md).

## Licencia y crÃ©ditos

El cÃ³digo y las instrucciones estÃ¡n bajo la [licencia MIT](LICENSE). Los textos de `data/` conservan la licencia de su fuente. [CREDITS.md](CREDITS.md) nombra las skills, papers y datasets de los que aprendiÃ³ este trabajo. Los metadatos de cita estÃ¡n en [CITATION.cff](CITATION.cff).
