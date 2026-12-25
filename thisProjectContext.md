# thisProjectContext.md — Maktabatullah (Fatawa & Fiqh Search Engine)

> Hand-over context for an AI assistant (Gemini). Read fully before changing anything.
> Author/owner: **Yasin Ullah** (Pakistan). License: MIT. Repo: `github.com/yasinULLAH/fatawa-and-fiqh`.
> Local path: `C:\phpserver\www\fatawa-and-fiqh` (served by local PHP/Apache; the app itself is purely static).

---

## 1. What this project is

**Maktabatullah (مکتبۃ اللہ)** is an offline-first, backend-free, single-page **bilingual (Urdu + English)** research engine for Islamic Fatawa, Fiqh, Tafsir and Lughat. It indexes **221,900 bilingual topic records from 620 classical book PDFs** (`data.AM`, 61.8 MB — every record carries both Urdu and English topic/book titles) and searches them in milliseconds with **real hybrid bilingual search**, an **Urdu regex-style operator language**, automatic **Urdu and English synonym expansion**, diacritic-insensitive matching and English→Urdu semantic expansion.

Shipped as: **PWA**, **two Android APKs** (native WebView: self-updating **Live** + fully bundled **Offline**), **Windows portable EXE** (Electron 40). All work fully offline.

Key facts:
- **No backend. No PHP. No MySQL/SQL database.** No server code, no accounts, no analytics. (Despite living in `www`, nothing is server-side.)
- UI is **Urdu, RTL** (`<html lang="ur" dir="rtl">`), with bilingual (Urdu/English) docs.
- Tech: Vanilla JavaScript + jQuery (barely used) + localForage + Service Worker + native Android WebView/Gradle flavors + Electron + GitHub Actions.
- The whole app (HTML + CSS + JS, ~17,100+ lines, ~689 KB) lives in **`index.html`**.
- PDFs are **not** shipped (copyright). Only the index is.

### User rules to respect when editing (from the owner)
- **Never add code comments** unless explicitly asked.
- **Never run automated browser testing**; the owner tests manually.
- MySQL exists on the machine (root/root) but is **not used by this project**.
- Prefer complete, drop-in-ready edits; single-file architecture is intentional.

---

## 2. File / folder map

```
fatawa-and-fiqh/
├── index.html                 689 KB  ENTIRE APP: markup, CSS, all JS (search engine, UI, modals, tools)
├── help.html                  14 KB   Standalone Urdu operator & shortcut guide
├── vid.html                   10 KB   Video player page for video/YouTube index entries
├── sw.js                      3.7 KB  Service worker, CACHE_NAME 'maktabatullah-vX.Y.Z' (rewritten each release)
├── manifest.json / manifest.webmanifest   identical PWA manifests (ur, rtl, standalone, theme #065f38)
├── data.AM                    61.8 MB MAIN DATASET: 221,900 bilingual UR | EN topic records (UTF-8, CRLF)
├── youtubeFatwaVidoes.AM      8.1 MB RAW SOURCE: 32,703 YouTube fatwa videos & timestamped segments (HTML-escaped anchor lines)
├── youtube_fatwa_videos.js    6.1 MB NORMALIZED video dataset: window.YOUTUBE_FATWA_VIDEOS (v2: ids, Urdu/Indic/Roman/English titles, channels, scholars, clip no., session/extras, startSec)
├── data-sample.txt            7 KB    Short sample/description of data.AM format
├── eng_ur_db.js               225 KB  English→Urdu term pairs (~9,973), global string `a`
├── fatawa_eng.js              11 KB   window.FATAWA_ENG_MAP: English phrase → Urdu query map
├── eng_synonyms.js            25 KB   window.ENGLISH_SYNONYMS: 365 English fiqh synonym groups / 2,319 unique terms (corpus-audited)
├── fatawa.js                  11 KB   341 definitions / 334 unique Urdu synonym groups, function synonoms() using inp.rp("a-b-c")
├── drive_pages_map.js         8.5 MB  window.MAKTAB_DRIVE_PAGES: per-book Google Drive page-image IDs
├── jquery.min.js, localforage.js      vendored libs
├── icon.png / icon-192.png / icon-512.png   app icons
├── .htaccess                  maps .webmanifest → application/manifest+json, .json → application/json
├── README.md (100 KB)         full bilingual technical+user docs
├── CLIENT-README.md (72 KB)   plain-Urdu non-technical handbook
├── FEATURES.md (38 KB)        feature/module report
├── docs/WHATSAPP-MESSAGE.md   share message text
├── metadata/
│   ├── pdfchatbot_metadata.json            (2.9 MB) per-book Drive folder + page image pattern
│   └── pdfrendering_detailed_summary.json  (1.8 MB) per-book render job status
├── PDF/some.txt               placeholder (real PDFs NOT in repo)
├── version.json               1 KB  Last released version/versionCode written back by CI
├── android/                   Pure native Android WebView project (Gradle 8.7, AGP 8.5.2, JDK 17)
│   ├── app/src/main/java/com/maktabatullah/fatawa/MainActivity.java
│   ├── app/src/bundled/assets/web/   Generated in CI: full offline app (index, data.AM, sw, icons)
│   ├── app/src/live/assets/          Thin live flavor (no bundled web assets)
│   └── EXPECTED-KEYSTORE-SHA256.txt  Permanent signing certificate fingerprint checked by CI
├── build/
│   ├── scripts/stage-web.js   copies/versions runtime files into a clean staging dir for APK/EXE
│   ├── scripts/build-youtube-dataset.js  rebuilds youtube_fatwa_videos.js from youtubeFatwaVidoes.AM
│   └── electron/              Electron project (main.js, package.json, build-resources/icon.png)
├── .github/workflows/build-release.yml    CI: builds both APK flavors + EXE, publishes GitHub release
└── .gitignore                 ignores build outputs, keystores/signing, node_modules, logs
```

`index.html` script loading order: inline key migration → inline redirect (collapses `//` in path) → `jquery.min.js` → `localforage.js` → `eng_ur_db.js?v=4` → `fatawa.js?v=4` → `fatawa_eng.js?v=4` → `eng_synonyms.js?v=4` → inline `<style>` → body → main inline `<script>` (starts ~line 5382). `drive_pages_map.js` is loaded lazily/optionally.

---

## 3. Datasets (full structure)

### 3.1 `data.AM` — primary bilingual corpus
- UTF-8 text, 61,786,136 bytes (~61.8 MB), **221,900 bilingual records, 620 books** (100% with canonical English book titles).
- Exact line shape:
  ```html
  <a href="../PDF/BOOK_NAME.pdf#page=12">فہرست : اصلی زینت صفحہ: 2 | Table of Contents : Real ornamentation</a>
  <a href="../PDF/QATL_E_NA_HAQ.pdf#page=42"> دیت : قتل ناحق صفحہ: 42 | Diyat (blood money) : Unjustified killing</a>
  ```
- `href` → relative PDF path + `#page=N`. Visible text is split on ` | ` into Urdu (`topic : book title صفحہ: N`) and English (`topicEn : bookTitleEn`).
- `buildCorpusIndex` joins wrapped unclosed `<a href="` lines (cleanly recovering the split record at lines 87850–87851).
- `parseRecordLine` stores `topic`, `topicEn`, `bookTitle`, `bookTitleEn`, `raw` (clean Urdu display string), `rawEn`, `topicNorm`, `topicEnNorm`, and `norm` (normalized Urdu + lowercased normalized English for instant bilingual scanning).
- `finalizeCorpusIndex` picks the modal clean English title per PDF as canonical `book.titleEn` and builds `titleNorm`/`titleEnNorm`.
- Filename in `href` is also used as the English/PDF search key (`!QAMOOS`).
- Cache version flag `maktabatullah_db = "4"` (auto-refreshes cached IndexedDB copy if older or missing ` | `).
- Display language preference: `maktabatullah_display_lang` (`both` default / `ur` / `en`), included in v3 backup/restore.

### 3.2 `eng_ur_db.js` — English→Urdu dictionary
Global variable `a` = one huge string with `\` line continuations. Entries separated by `|`, each `english/alt english-اردو/متبادل/متبادل`:
```
how to prayer/how to pray-نماز کس/کیس/طریق|
mosque/masjid-مسجد|
sunnah-سنت|
```
~9,973 terms. Parsed by `initDictionaries()` into `state.engSingleMap`, `state.engPhrases` (longest-first), `state.engRawPairs`, `state.engAllEntries`.

### 3.3 `fatawa_eng.js` — phrase map
`window.FATAWA_ENG_MAP = { "how to perform wudu": "وضو کا طریق", ... }`. Merged into engPhrases/`fatawaEngEntries` (badge-labeled in explorer).

### 3.4 `fatawa.js` — Urdu synonym groups
Function `synonoms()` with lines like `inp = inp.rp("فرج-شرمگاہ-اندام نہانی")` — each call is one group of hyphen-separated synonyms (341 definitions / 334 unique groups). A trailing `٪` on a term means whole-word match only. Parsed into `state.synonymGroups` / `synNormGroups`. Note: code is parsed as text/pattern, not executed with a real `inp`.

### 3.4.1 `eng_synonyms.js` — English synonym groups
`window.ENGLISH_SYNONYMS = [ ... ]`: **365 curated `/`-separated English fiqh synonym groups, 2,319 unique terms**, built by auditing the real corpus (frequency-mining uncovered fiqh unigrams/bigrams/trigrams from the 221,900 English topics; honorifics and generic words intentionally excluded; two intentional cross-group merges exist: `prophetic tradition` links `sunnah` ↔ `hadith`, `trust` links `waqf` ↔ `amanah`). Supports single words (`prayer/prayers/praying/pray/salah/salat/namaz`, `wudu/ablution`) and 2–3 word phrases (`blood money`, `ritual bath`, `prayer times`, `sajdah sahw`, `mahr dower`). Parsed by `parseEnglishSynonymGroups()` into `state.engSynonymGroups` / `engSynNormGroups`; `buildEnglishSynonymIndex()` builds a union-find index (`normToId`, unique `terms`, `termComp`, `comps`) used by the independent `#engsyn` toggle. Query matching is case-insensitive and whole-word (`\b`), inflection/plural-aware, merges adjacent Latin query tokens up to 3 words for known phrases, and disables expansion for negated tokens, exact mode, and translated Urdu alt clauses. When a phrase merge occurs, `compileExpression` emits the phrase-expanded clause **and** keeps the original token clause as an OR fallback so expansion never reduces recall. English synonym terms also feed the Explorer (`Alt+T`) and suggestion/alternative scoring.

### 3.5 `drive_pages_map.js` (8.5 MB)
`window.MAKTAB_DRIVE_PAGES = { "book.pdf": { "f": "<Drive folder id>", "p": ["<page1 file id>", "<page2 file id>", ...] }, ... }`.
Used when setting `maktab_drive_images` ≠ `"0"` to show pre-rendered page JPEGs from Google Drive instead of a PDF viewer.

### 3.6 `metadata/*.json`
Keyed by book id (e.g. `"1000WAQIAT"`):
- `pdfchatbot_metadata.json`: `{ book_title, pdf_filename, access_pattern: "rendered_pages/<id>/page_{page_number}.jpg", example_page_1, shared_folder_link, instruction }`
- `pdfrendering_detailed_summary.json`: `{ pdf_name, local_drive_path: "/content/drive/MyDrive/maktaba_jibreel_pdfs/rendered_pages/<id>", status: "COMPLETED", shared_folder_link }`
These are Google-Colab pipeline outputs (PDF→JPG pages uploaded to Drive); not read by the app at runtime.

### 3.7 External Q&A / "MJB" dataset (remote)
Sister repo **`yasinULLAH/Maktaba-Jibreel-Andriod-Version-With-Books-and-info`** (`fatawa_fiqh_viewer/data/`) provides a Q&A index (`kind: "qa"` records: سوال و جواب) and Unicode book texts. `index.html` tries, in order: jsDelivr CDN (`MJB_CDN_BASE`), `raw.githubusercontent.com` (`MJB_RAW_BASE`), GitHub LFS media (`MJB_LFS_BASE`), and a sibling folder `../Maktaba Jibreel Andriod Version With Books and info/fatawa_fiqh_viewer/data/`. Detects Git-LFS pointer files. Cached in IndexedDB via `localforage.createInstance({name:"MaktabatullahMjb", storeName:"mjb_cache"})`. Merged into the corpus (`state.qaMerged`); togglable via `maktab_qa_enabled` (`"0"` = off). `state.qaIndexData`, `state.mjbIndexData`, `state.qaBookCache`, `state.mjbBookCache` hold it. Includes a "deep Q&A search" (`state.deepQaSearch`, cancellable) and a Q&A reader modal (`state.qaModalState`).

### 3.8 YouTube fatwa videos (`youtubeFatwaVidoes.AM` → `youtube_fatwa_videos.js`)
- Source: `youtubeFatwaVidoes.AM` — 32,703 HTML-escaped `<a href="https://www.youtube.com/watch?v=ID[&t=Ns]">…</a>` lines (12,965 unique videos, 19,942 timestamped segments).
- `build/scripts/build-youtube-dataset.js` normalizes it into `youtube_fatwa_videos.js` → `window.YOUTUBE_FATWA_VIDEOS = {v: 2, total, uniqueVideos, timestamped, channels[31], scholars[24], items[[id, urdu, roman, english, chIdx, scIdx, clipNo, extras, startSec?], …]}`.
- The app lazy-loads that file (`loadVideoDataset()`), merges every item into `state.corpus` as `kind: "video"` (ids start at 5,000,000, `href` = watch URL, `norm` = all title variants + channel + scholar), so videos are searched by the normal engine in Urdu, English and Roman Urdu.
- UI: source filter option `video` ("یوٹیوب ویڈیوز"), `video` badge + channel/scholar/clip tags in result rows, `دیکھیں` button → in-app player modal (`videoPlayerModal`, YouTube embed) with links to `vid.html?yt=<id>&t=<title>&ch=<channel>` and to YouTube, plus the in-app browser modal (`videosModal`) with search, channel/scholar filters, sorting and a thumbnail grid.
- Offline UX: `navigator.onLine` drives an "آف لائن" notice in the browser modal, placeholder thumbnails, "انٹرنیٹ درکار" tags on video results, an offline panel + retry button in the player, and auto-resume of the pending video when connectivity returns. `closeVideoPlayer()` removes the iframe so playback stops on close.
- Videos are bookmarkable/recent/shareable/exportable like any other record (`kind: "video"` is stored in the bookmark payload).

---

## 4. "Database" / persistence layer (client side only)

### 4.1 IndexedDB via localForage
| Store | Key | Content |
|---|---|---|
| default localForage | `QuranData` | raw `data.AM` text cache (set after first download) |
| `MaktabatullahMjb` / `mjb_cache` | various | Q&A index and book texts |

### 4.2 localStorage keys
| Key | Purpose |
|---|---|
| `maktabatullah_db` (legacy `db`) | `"4"` = bilingual `QuranData` cache valid (must contain ` \| `); missing/`"2"`/`"3"` → refetch `data.AM` |
| `maktabatullah_display_lang` | `"both"` (default UR+EN) / `"ur"` / `"en"` |
| `maktab_theme` | `light` / `sepia` / `dark` |
| `maktab_font_size` | 15–28 (default 20) |
| `maktab_font_family` | Jameel / Noto / Calibri / System (synced to help.html, vid.html) |
| `maktabatullah_toggles_v1` (legacy `maktab_toggles_v1`) | JSON of 7 search toggles (`dpsrch`, `engsrch`, `engsyn`, `ch`, `od`, `exactMode`, `liveSearch`) |
| `maktab_page_size` | 25/50/100/200 (default 50) |
| `maktab_pdf_base` | PDF base path (default `../PDF/`) |
| `maktab_video_base` | video base path |
| `maktab_drive_images` | `"0"` disables Drive page images |
| `maktab_qa_enabled` | `"0"` disables Q&A dataset |
| `maktab_bookmarks_v2` | JSON array of bookmarks `{kind:"am"|"qa", topic, book, page, href, category, note, qaId?, ...}` |
| `maktab_custom_bm_cats` | user bookmark categories (default category `"عام"`) |
| `maktab_recent_v1` | recently viewed (max 40) |
| `maktab_history_v2` | search history (max 30) |
| `maktab_last_read_v1` | last-read entry |
| `maktab_z_gold_rate`, `maktab_z_silver_rate`, `maktab_z_unit` (default `tola`), `maktab_z_method`, `maktab_z_nisab_std` | Zakat calculator settings |
| `searchT` | legacy |

Backup/Restore = JSON export (`version: 3`; imports v2 & v3) of bookmarks, recent, history, toggles, settings.

### 4.3 Caches
- Cache API: `maktabatullah-vX.Y.Z` (shell + static assets). `.AM` and `.pdf` always go to network/filesystem.
- In-memory: `state.searchCache` (Map), fuzzy vocabulary (`fuzzyVocab`, "did you mean" `dymCache`).

---

## 5. Application architecture (`index.html`)

### 5.1 Global `state` (line ~4393)
`corpus[]`, `rawLines`, `indexCursor/indexDone/indexTimer`, `books[]`, `bookByPdf`, MJB/QA maps & caches, `synonymGroups`, `engSingleMap`, `engPhrases`, `engAllEntries`, `allMatches`, `filteredMatches`, `renderedCount`, `pageBatchSize`, `activeBookIdx/activeBookCat`, `activeTocBookIdx/Page`, `bookmarks`, `recentViewed`, `history`, `localPdfFiles` + `localPdfObjectUrls` (user-attached local PDFs), `lastQueryMeta`, `lastFilterRegs`, `searchCache`, `pdfViewer`, `pendingSearch`.

### 5.2 Runtime flow
1. `DOMContentLoaded` → theme/typography → load bookmarks & history → `initDictionaries()` → `bindEvents()` → load data.
2. Data load: known-stale flags (`"2"`/`"3"`) force XHR `data.AM`; otherwise the app reads `localforage.getItem("QuranData")` **first** (accepts a string or a Blob decoded via `text()`/FileReader, validated to contain ` | `) and only downloads when the cache is missing/invalid (XHR with `overrideMimeType text/plain; charset=utf-8`, progress bar capped at 99%, fallback total 61,786,136 bytes). The corpus is saved back as a **Blob** (fallback: raw string), and `maktabatullah_db="4"` is set best-effort afterwards; cache reads do not depend on the flag, so a failed flag write cannot cause a re-download loop. Cache write/read failures log a console warning and show a toast.
3. `buildCorpusIndex` splits lines → `processIndexChunk(35000)` async batches (sync via `ensureCorpusIndexedSync()` when a `?q=` URL search must run immediately) → finalize books/counters.
4. Search: `compileSearchSpec()` → scan corpus with `matchRecordAgainstSpec()` → `allMatches` → sort/filter → batched render (`renderedCount`) → export/print/bookmark.
5. Q&A dataset loads in the background and merges into results.
6. Service worker network-first for HTML/JS (auto-update, one reload on takeover), cache-first for static assets.

URL params: `?q=<query>`; `?tab=books|bookmarks|tools` (PWA shortcuts).

### 5.3 Key functions (by area)
- **Utilities**: `showToast`, `showError`, `escapeHtml`, `escapeRegex`, `safeStorageSet`, `copyTextReliable`, `shareTextNativeOrWhatsApp`, `downloadBlob`, `yieldToMain`.
- **Normalization**: `stripDiacritics`, `normalizeChar`, `normalizeText(text, ignoreDiacritics, …)`, `buildTextWithIndexMap` (maps normalized→original positions for highlighting), `wrapWordBoundary`.
- **Dictionaries/translation**: `initDictionaries`, `lookupEnglishWord`, `translateEnglishQuery` (phrases longest-first → word map → stopword drop → strip leftover Latin), `translateEnglishToUrdu`.
- **Synonyms**: `expandTokenWithSynonyms`, `buildSynonymAltRegex`, `synonymTermMatches`.
- **Query compiler**: `convertUrduRegexToken` (per-token operators) → `splitTopLevelClauses` → `tokenizeClauseItems` (token/group/phrase, negation) → `compilePhraseItem` → `compileExpression` → `matchCompiledClauses` → `compileSearchSpec(raw, options)` (modes: exact, engDirect, synonyms, anyOrder, ignoreDiacritics) → `matchRecordAgainstSpec`.
- **Data/index**: `buildCorpusIndex`, `processIndexChunk`, `ensureCorpusIndexedSync`, MJB loaders (`parseMjbJsPayload`, base resolvers).
- **Books/PDF**: books directory, TOC modal (`openBookTocModal`), `renderBookBreakdownModal`, PDF modal with `navigatePdfPage`, local PDF folder mapping, Drive-image viewer.
- **Lists**: `renderRecentModalList`, `renderBookmarksModal`, `exportBookmarks(format)`, history.
- **Explorers**: `renderSynExplorer`, `renderEngExplorer` (limit 300), `renderEngTranslator`.
- **Videos**: `loadVideoDataset`, `mergeVideoDataset`, `videoDisplayTitle`, `applyVideoFilters`, `buildVideoCard`, `openVideosModal`, `openVideoRecord`/`openVideoById` (opens `vid.html`), `bindVideoEvents`.
- **Fiqh tools** (Tools modal, `openToolsModal`): Zakat (`updateZakatCalculator`, karat rows), Ushr (`updateUshrCalculator`), Fitrana/Fidya (`updateFkCalculator`), Shar'i weights converter (`updateShariahWeightsConverter`), Hijri↔Gregorian (`gregorianToHijriTool`, `hijriToGregorianTool`, `kuwaitiGregorianToHijri`, `runGToHAndAge`, `runHToG`), Hawl calculator (`runHawlCalc`), **Inheritance/Mirath calculator** (`MirasFraction`, `calculateMirasExact`, `runMirasCalculator`, with hajb/exclusion logic and awl/radd).
- **Settings/theme**: `applyTheme`, `applyTypography`, `saveTogglesState/loadTogglesState`, `loadPageBatchSize`, `updateDbInfoBox`, `clearAppCacheAndReload`.
- **Input/UX**: `syncInputDirection` (auto RTL/LTR), `initUrduVirtualKeyboard`, `initVoiceSearch`, `initMobileGesturesAndBackButton` (mobile back button / swipe), `initCalculatorShareButtons`, `initProductionEnhancements`, `applyChromeOffsets`, `syncNetworkPill`, PWA install (`updatePwaInstallUi`, `triggerPwaInstall`).
- **Export**: `exportResults` (TXT/CSV/HTML/print).

### 5.4 UI modules
Header/brand bar · search card + operator drawer · recent searches · home/empty state · results (badges, highlight, load-more, sort/filter, per-book breakdown) · books directory with categories · PDF viewer · Q&A viewer · bookmarks (categories, notes, export) · recently viewed · backup/restore · settings · themes (light/sepia/dark) · mobile bottom tab bar · help modal · video modal · fiqh glossary / synonym explorer / English explorer / tools calculators · keyboard shortcuts · toasts & error boundaries.

---

## 6. Search query language (Urdu operators)

| Symbol | Meaning | Regex |
|---|---|---|
| `۔` | zero or more chars | `.{0,}?` |
| `،` | one or more chars | `.+?` |
| `'` | optional single char | `.?` |
| `؎` or `ْ` | exactly one char | `.` |
| `؟` | 0–2 chars | `.{0,2}` |
| `؛` | previous token optional | `(?:x){0,1}` |
| `ٓ` (madd) | optional char between every letter | `.?` |
| `/` | OR between words | alternation |
| `&` or `|` | OR between clauses | clause split |
| `٪` or `%` | whole word only | lookarounds |
| `٭` | start of text | `^` |
| `x:y` | either letter | `[xy]` |
| `1۔3` | distance 1–3 chars | `.{1,3}` |
| `!` (prefix) | English-direct mode (match PDF filename; synonyms off) | mode switch |
| `( )` | grouping (nestable) | group |
| `"..."` | exact consecutive phrase | `\s+` |
| `-term` | exclude term/group (NOT) | negative clause |

Semantics: clauses OR; tokens within a clause AND (any order if "any order" on, else joined with `.*` in typed order). Exact mode escapes the whole query as a literal. Synonyms are added only to tokens with no other operator. English input is auto-translated unless English-direct. Matching is case-insensitive; highlight regexes come from the matching clause.

---

## 7. Build, packaging & deployment

- **Run locally**: any static server (`python -m http.server`, `npx serve`, or the existing `www` Apache/PHP). Must be served over HTTP(S) (not `file://`) for XHR/service worker.
- **Staging**: `node build/scripts/stage-web.js <dest>` copies `RUNTIME_FILES` (index.html, help.html, vid.html, sw.js, both manifests, jquery, localforage, fatawa.js, fatawa_eng.js, eng_ur_db.js, drive_pages_map.js, youtube_fatwa_videos.js, data.AM, 3 icons) and fails if `data.AM` < 10 MB. **Keep this list in sync with `sw.js` assets and `index.html` script tags.**
- **Android**: `android/` — pure native WebView (no Capacitor). Product flavors `bundled` (offline; assets served via `WebViewAssetLoader` at `https://appassets.androidplatform.net/assets/web/index.html`) and `live` (thin; opens `https://yasinullah.github.io/fatawa-and-fiqh/index.html`, package id `.live`). compileSdk/targetSdk 34, minSdk 24, Gradle 8.7, AGP 8.5.2, JDK 17. `versionCode` = workflow run number + 1000; release signing from `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` with V1+V2+V3 enabled. Both flavors share `MainActivity` (sticky immersive fullscreen, IME-only insets, cookies/third-party cookies, crash screen, file chooser, audio permission), and CI verifies both with `zipalign -c 4` + `apksigner` against `android/EXPECTED-KEYSTORE-SHA256.txt`. `data.AM` is bundled only in the `bundled` flavor.
- **Windows**: `build/electron` — Electron 40.10.6 + electron-builder 26.18.1; appId `com.maktabatullah.fatawa`; portable x64 `Maktabatullah-portable.exe`; `main.js` serves `process.resourcesPath/web` from a loopback-only HTTP server (`127.0.0.1`, random port) and also looks for a `PDF` folder in resources.
- **CI/CD**: `.github/workflows/build-release.yml` on every push to `main`: compute next `vX.Y.Z` tag → Android job (Ubuntu, JDK 17) → Windows job → release job (versioned offline APK + stable alias + `Maktabatullah-live.apk` + `Maktabatullah-portable.exe` + `SHA256SUMS.txt` + `live-build.json`, bilingual notes). The live APK is reused when the Android shell hash (`android/**`, icon, live URL) matches the previous release. The release job also commits the new version back into `version.json`, `build/electron/package.json` and `sw.js`. Nothing is built locally.
- **Update caveat**: the release workflow stamps a new `maktabatullah-vX.Y.Z` cache name into `sw.js` on every release; `stage-web.js` also versions the staged copy for APK/EXE builds. If editing manually, bump it too.
- **GitHub Pages** deployment is also supported.

---

## 8. Conventions & pitfalls for future development

1. **Single-file app**: edit `index.html` in place; do not split without being asked. Use `var`/function-style consistent with existing code (ES5-ish, IIFE-style scope).
2. **No comments** in code (owner rule).
3. All user-facing text is **Urdu**; keep RTL layout and Jameel Noori Nastaleeq-style font stacks working in light/sepia/dark.
4. Performance: ~222k records in memory; index in chunks of 35,000; avoid per-record DOM work; render results in batches; use `yieldToMain()` for long loops.
5. Always use `escapeHtml` for injected text and `escapeRegex` for literals.
6. Operator characters are Arabic-script punctuation (`۔ ، ؎ ؟ ؛ ٭ ٪ ٓ`), not ASCII — be careful with encoding (files are UTF-8; Windows PowerShell may display mojibake).
7. `data.AM` is 41 MB — never load it into tooling wholesale; use sampling.
8. Dataset line format must be preserved exactly or the parser/book grouping breaks.
9. Persisted settings keys are part of backup format (v3) — keep backward compatibility (v2 import).
10. PDFs are expected at `../PDF/` relative to the app (configurable via `maktab_pdf_base`, or attach a local folder in Settings).
11. Large generated data files (`drive_pages_map.js`, `metadata/*.json`) are machine-generated; don't hand-edit.
12. Docs to update when features change: `README.md`, `CLIENT-README.md`, `FEATURES.md`, and `help.html`.

---

## 9. Quick-start prompts for Gemini

- "Using thisProjectContext.md, add a new operator to the query compiler" → touch `convertUrduRegexToken`, `help.html`, README §6.
- "Add a new calculator" → Tools modal markup + `openToolsModal` + new `update…Calculator` function in `index.html`.
- "Add synonyms" → add `inp = inp.rp("a-b-c")` lines to `fatawa.js`.
- "Add English terms" → append `eng/alt-اردو|` entries to `eng_ur_db.js` or keys to `fatawa_eng.js`.
- "Add books to the index" → append correctly formatted lines to `data.AM`; ensure the PDF exists in the PDF folder.
- "Release" → push to `main`; CI builds APK/EXE.
