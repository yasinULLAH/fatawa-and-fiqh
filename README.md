# 🕋 Maktabatullah — Fatawa & Fiqh Search Engine
# مکتبۃ اللہ — فتاویٰ و فقہ سرچ انجن

**Author | مصنف:** Yasin Ullah (Pakistani | پاکستانی) 👤

[![GitHub last commit](https://img.shields.io/github/last-commit/yasinULLAH/fatawa-and-fiqh?style=flat-square)](https://github.com/yasinULLAH/fatawa-and-fiqh)
[![Repo Size](https://img.shields.io/github/repo-size/yasinULLAH/fatawa-and-fiqh?style=flat-square)](https://github.com/yasinULLAH/fatawa-and-fiqh)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](https://github.com/yasinULLAH/fatawa-and-fiqh/blob/main/LICENSE)
[![Latest release](https://img.shields.io/github/v/release/yasinULLAH/fatawa-and-fiqh?style=flat-square&label=release)](https://github.com/yasinULLAH/fatawa-and-fiqh/releases/latest)
[![Build APK & EXE](https://github.com/yasinULLAH/fatawa-and-fiqh/actions/workflows/build-release.yml/badge.svg)](https://github.com/yasinULLAH/fatawa-and-fiqh/actions/workflows/build-release.yml)

> **Maktabatullah** is a fast, offline-first **bilingual (Urdu + English)** research engine for Islamic Fatawa, Fiqh, Tafsir and Lughat. It indexes **221,900 bilingual topics from 620 classical volumes** (`data.AM`, 61.8 MB — every record carries both Urdu and English topic/book titles) and searches them in milliseconds using **real hybrid bilingual search**, Urdu regex-style operators, automatic synonym expansion, diacritic-insensitive matching, English/Roman-Urdu translation, corpus-grounded typo correction, and smart "did you mean" alternatives — plus a 3-mode display language switcher (**`UR/EN`** · **`اردو`** · **`EN`**), bilingual book directory & TOCs, PDF page jumping, bookmarks with notes, and bilingual export/print.
>
> It is a single-page, backend-free application, shipped as an **installable PWA**, **two fullscreen Android APKs** (a self-updating **Live APK** and a fully bundled **Offline APK**) and a **portable Windows EXE** that all work entirely offline.
>
> **مکتبۃ اللہ** 620 کلاسیکی کتب کے **2,21,900 دو لسانی (اردو + انگریزی) عنوانات** (`data.AM`، 61.8 MB) کو ملی سیکنڈوں میں تلاش کرنے والا جدید آف لائن-فرسٹ تحقیقی انجن ہے — حقیقی دو لسانی (Real Bilingual) تلاش، **`UR/EN` · `اردو` · `EN`** ڈسپلے سوئچر، اردو ریجیکس نما علامات، خودکار مترادفات، اعراب سے پاک تلاش، انگریزی تا اردو ترجمہ، مکمل دو لسانی کتب ڈائریکٹری، PDF صفحہ تک رسائی، بک مارکس مع ذاتی نوٹس اور دو لسانی ایکسپورٹ/پرنٹ کے ساتھ۔

### Why Maktabatullah | اہم خصوصیات

- 🔍 **221,900 bilingual topics · 620 books** (61.8 MB `data.AM`) indexed locally — every topic and book title carries both **Urdu and English**.
- 🌐 **Real Bilingual Search (UR + EN)** — English queries search the bilingual English corpus directly (even terms not in the dictionary like `rickshaw`, `unjustified killing`, `ornamentation`) AND simultaneously expand via English→Urdu dictionary + Urdu synonyms (`blood money` → English hits + `دیت` hits), with dual-language `EN + UR` match badges and relevance ranking.
- 🗣️ **3-mode Display Language Switcher (`UR/EN` · `اردو` · `EN`)** — switch seamlessly between paired bilingual cards (default), classic Urdu-only, or English-first LTR layout with proper Nastaleeq + sans-serif font pairing and zero bidi jumbling.
- ⚡ **Urdu operator language** — roots, optional letters, word distance, alternatives, exclusion (`-term` accurately respects both languages), exact phrases and nested groups.
- 📚 **Bilingual research workspace** — books directory with Urdu & English titles and TOC filtering, PDF page jumping, bookmarks with categories/notes, recently viewed, and bilingual export (TXT, CSV with separate UR/EN columns, HTML, Print/PDF).
- 🧮 **Fiqh companion** — glossary, synonym explorer, Zakat and Shar'i measures calculator.
- 📴 **Truly offline** — the full index is bundled inside the Offline APK and portable EXE; the Live APK and PWA cache it on the first online launch, then keep working with no internet.
- 🎨 **Comfortable reading** — light/sepia/dark themes, four font families, 15–28 px text, and a responsive mobile tab bar.

**Tech stack | ٹیک اسٹیک:** Vanilla JavaScript · jQuery · localForage · Service Worker / PWA · native Android WebView + Gradle product flavors (Live & Offline APK) · Electron 40 + electron-builder (portable Windows EXE) · GitHub Actions CI/CD.

> 📚 **Documentation set | دستاویزات:**
> - `README.md` — this complete technical + user documentation (English + Urdu)
> - `CLIENT-README.md` — plain-Urdu, non-technical client handbook
> - `FEATURES.md` — comprehensive feature & module report

---

<a id="downloads"></a>

## 📥 Download & Install | ڈاؤن لوڈ اور انسٹال

**Latest release | تازہ ترین ریلیز:** [github.com/yasinULLAH/fatawa-and-fiqh/releases/latest](https://github.com/yasinULLAH/fatawa-and-fiqh/releases/latest)

| Platform | Direct download | What you get |
|---|---|---|
| 🟢 **Android — Live APK (recommended)** | **[⬇️ Maktabatullah-live.apk](https://github.com/yasinULLAH/fatawa-and-fiqh/releases/latest/download/Maktabatullah-live.apk)** | Install once and forget. Thin WebView shell for the live PWA; after the first online load it works offline and updates itself from GitHub Pages. |
| 📴 **Android — Offline APK** | **[⬇️ Maktabatullah-offline.apk](https://github.com/yasinULLAH/fatawa-and-fiqh/releases/latest/download/Maktabatullah-offline.apk)** | The complete app (including the 61.8 MB bilingual index) inside the APK. Works with **no internet ever**; install again to update. The release page also attaches the versioned file `Maktabatullah-vX.Y.Z-offline.apk`. |
| 🪟 **Windows 10/11 — portable EXE** | **[⬇️ Maktabatullah-portable.exe](https://github.com/yasinULLAH/fatawa-and-fiqh/releases/latest/download/Maktabatullah-portable.exe)** | Single portable EXE, no install, no admin rights, starts fullscreen, fully offline. |
| 🌐 **Web / PWA** | [yasinullah.github.io/fatawa-and-fiqh](https://yasinullah.github.io/fatawa-and-fiqh/) | Install from the browser (first load needs internet, then works offline). |
| 📚 **Book page images (backup)** | **[⬇️ images-backup-v1](https://github.com/yasinULLAH/fatawa-and-fiqh/releases/tag/images-backup-v1)** | One zip per book with the pre-rendered page JPGs — 620 books, ~34.3 GB total. Full index: [manifest.json](https://github.com/yasinULLAH/fatawa-and-fiqh/releases/download/images-backup-v1/manifest.json) |

**Which Android APK should I choose? | کون سا APK؟**

| Variant | Best for | Updates |
|---|---|---|
| 🟢 **Live APK** — `Maktabatullah-live.apk` | Normal daily use on a phone that sometimes has internet | Install **once**. The first launch needs internet so the site's service worker can cache everything; afterwards it works offline and new app versions arrive silently from GitHub Pages. |
| 📴 **Offline APK** — `Maktabatullah-offline.apk` | Frozen/archived deployments, devices that will never see internet, or a fixed known-good version | Rebuilt on every commit. To update, install the new APK over the old one; the same permanent signing key and a higher versionCode keep your app data. |

> **Same key, separate app data | ایک ہی دستخط، الگ ڈیٹا:** both APKs are signed with the **same permanent keystore**, so each variant installs over its own older versions. The live APK is a separate Android package (`com.maktabatullah.fatawa.live`), so its bookmarks/settings are **not shared** with the Offline APK. If you switch variants, use **Settings → Backup (JSON) / Restore** in the app to move your data. Both can be installed side by side.

> **Page image mirror | صفحہ تصاویر:** Every book's rendered pages are backed up as `BOOK_FOLDER.zip` (inside: `BOOK_FOLDER/Page_0001.jpg …`). Direct link pattern: `https://github.com/yasinULLAH/fatawa-and-fiqh/releases/download/images-backup-v1/<BOOK_FOLDER>.zip` — e.g. [AAJ_KA_SABAQ.zip](https://github.com/yasinULLAH/fatawa-and-fiqh/releases/download/images-backup-v1/AAJ_KA_SABAQ.zip). The app itself still loads pages from Google Drive; this release is the public backup.

> **Built only on GitHub | صرف گٹ ہب پر:** the Live APK, Offline APK and portable EXE are built automatically by **GitHub Actions** on every push to `main`. The version (`vX.Y.Z`) increments automatically, the Android `versionCode` is derived from the workflow run number, and every release ships SHA-256 checksums plus a `live-build.json` shell fingerprint. Build definition: [`.github/workflows/build-release.yml`](.github/workflows/build-release.yml).

**Android — install | اینڈرائیڈ:**
1. Download **Maktabatullah-live.apk** (recommended) or **Maktabatullah-offline.apk** on your phone and open it.
2. If Android asks, allow **Install unknown apps** for your browser or file manager.
3. Install and open **Maktabatullah**.
4. **Live APK:** keep internet on for the first launch so the app can cache itself; after that it works offline. **Offline APK:** the 61.8 MB bilingual index is already inside, so airplane mode works on the very first launch.
5. If an OEM installer (for example Infinix XOS) hangs on "Installing…", temporarily turn off **Play Protect** during installation, then turn it back on. The APK is checked in CI with `zipalign -c 4` and `apksigner verify` before upload.
6. Upgrading from a build older than v1.0.25? That older copy used a temporary signing key — uninstall it **once**. All releases from now on use the permanent key and install directly over the previous version without losing data.

**Windows — run | ونڈوز:**
1. Download **Maktabatullah-portable.exe** and double-click it (nothing is installed, no admin rights needed).
2. The build is unsigned, so SmartScreen may warn: choose **More info → Run anyway**.
3. `F11` toggles fullscreen, `Esc` leaves fullscreen.
4. Optional offline PDFs: create a folder named `PDF` **next to the EXE** and put your book PDFs inside it (file names must match the index). The desktop app serves them automatically.

**Offline & PDFs | آف لائن اور PDFs:** The complete search index (221,900 topics / 620 books) is bundled in the Offline APK and portable EXE; the Live APK caches it on the first online run — search, books directory, bookmarks, notes, glossary and calculator then work with zero internet. **The PDF books themselves are not included** for copyright reasons; page viewing needs the matching PDFs on your device (a `PDF` folder next to the EXE on Windows, or attach a local folder from Settings where the platform's folder picker supports it). YouTube-linked entries need internet.

**Updates | اپ ڈیٹ:** The Live APK updates itself from the web (GitHub Pages caches assets for about 10 minutes — fully close and reopen once if an update is not visible yet). The Offline APK updates by installing the new APK over the old one (same signing key, bookmarks are kept); the EXE updates by replacing the file. Every release lists its changes, version, checksums and direct download links.

---

## 📑 Table of Contents | فہرست

1. [Download & Install (APK / EXE) | ڈاؤن لوڈ اور انسٹال](#downloads)
2. [Overview | تعارف](#sec-1)
3. [What This App Does | یہ ایپ کیا کرتی ہے](#sec-2)
4. [Collection & Data | مجموعہ اور ڈیٹا](#sec-3)
5. [Feature Tour (all modules) | مکمل خصوصیات](#sec-4)
6. [Search Reference | تلاش کی مکمل رہنمائی](#sec-5)
7. [Operator Table | علامات کی جدول](#sec-6)
8. [Step-by-Step Workflows | مرحلہ وار طریقے](#sec-7)
9. [Settings Reference | سیٹنگز کی رہنمائی](#sec-8)
10. [Keyboard Shortcuts | کی بورڈ شارٹ کٹس](#sec-9)
11. [Files & Architecture | فائلیں اور ساخت](#sec-10)
12. [First Load, Cache & Offline | پہلی لوڈنگ، کیش اور آف لائن](#sec-11)
13. [Running & Deployment | چلانا اور شائع کرنا](#sec-12)
14. [Data, Privacy & Limits | ڈیٹا، رازداری اور حدود](#sec-13)
15. [Troubleshooting | مسائل کا حل](#sec-14)
16. [FAQ | اکثر پوچھے گئے سوالات](#sec-15)
17. [Contributing & License | شراکت اور لائسنس](#sec-16)
18. [Credits | اعترافات](#sec-17)

---

<a id="sec-1"></a>

## 1. Overview | تعارف

**English.** Maktabatullah is a browser-based research tool for Islamic Fatawa and Fiqh. It does not contain the books themselves; instead it contains a very large, carefully structured **topic index** of the Maktaba Jibreel collection. Every record points to one book (PDF file) and one page number. You search the index with ordinary Urdu words or advanced operators, and the app shows matching topics. Clicking a result opens the referenced PDF page — from a PDF folder next to the app, from a folder you attach from your own computer, or from an online link if the index entry is a web/YouTube reference.

The interface supports three instant modes (**`UR/EN` bilingual default**, **`اردو` classic RTL**, and **`EN` English-first LTR**) with proper script isolation and font pairing. After the first successful load, the 61.8 MB bilingual `data.AM` file is cached on the device (`maktabatullah_db = "4"`), and the application shell is cached by a service worker, so daily searches work completely offline.

**اردو۔** مکتبۃ اللہ ایک براؤزر میں چلنے والا تحقیقی آلہ ہے جو اسلامی فتاویٰ و فقہ کے لیے بنایا گیا ہے۔ اس میں کتابیں خود موجود نہیں بلکہ مکتبہ جبریل کے مجموعے کا ایک بہت بڑا اور منظم **موضوعاتی اشاریہ** موجود ہے۔ ہر اندراج ایک کتاب (PDF فائل) اور ایک صفحہ نمبر کی طرف اشارہ کرتا ہے۔ آپ عام اردو الفاظ یا جدید علامات سے تلاش کرتے ہیں اور ایپ ملتے جلتے عنوانات دکھاتی ہے۔ نتیجے پر کلک کرنے سے متعلقہ PDF صفحہ کھل جاتا ہے — ایپ کے ساتھ موجود PDF فولڈر سے، آپ کے کمپیوٹر کے منسلک فولڈر سے، یا اگر اندراج کسی ویب/یوٹیوب حوالے کا ہو تو آن لائن لنک سے۔

ایپ تین فوری موڈز (**`UR/EN` دو لسانی ڈیفالٹ**، **`اردو` کلاسک RTL**، اور **`EN` انگریزی فرسٹ LTR**) کو سپورٹ کرتی ہے، درست خط اور سمت کی علیحدگی کے ساتھ۔ پہلی کامیاب لوڈنگ کے بعد 61.8 MB کی دو لسانی `data.AM` فائل ڈیوائس پر محفوظ ہو جاتی ہے (`maktabatullah_db = "4"`) اور ایپلیکیشن شیل سروس ورکر کے ذریعے کیش ہو جاتا ہے، اس لیے روزمرہ تلاش انٹرنیٹ کے بغیر بھی کام کرتی ہے۔

### At a glance | ایک نظر میں

| Item | Detail | تفصیل |
|---|---|---|
| Indexed topics | **221,900** records | **2,21,900** اندراجات |
| Books referenced | **620** PDF volumes | **620** کتب |
| YouTube fatwa videos | **32,703** entries (**12,965** unique videos, **19,942** timestamped segments, **31** channels, **24** scholars) | **32,703** یوٹیوب فتوی ویڈیوز و سوالات |
| Synonym groups | **334** unique fiqhi Urdu groups (341 definitions, 793 linked terms); **463 English synonym groups / 2,944 terms** (`eng_synonyms.js`, corpus-audited) | **334** فقہی اردو مترادف گروپ؛ **463 انگریزی مترادف گروپ / 2,944 الفاظ** (`eng_synonyms.js`) |
| English → Urdu terms | **~9,900** entries + Roman Urdu map + phrase map | **تقریباً 9,900** اصطلاحات |
| Data file | `data.AM` — 61,786,136 bytes (~61.8 MB, bilingual UR \| EN) | `data.AM` — تقریباً 61.8 MB (دو لسانی) |
| Interface | Urdu RTL, optional English search | اردو RTL، اختیاری انگریزی تلاش |
| Works offline | Yes, after first load | جی ہاں، پہلی لوڈنگ کے بعد |
| Installable | Yes (PWA, Android/desktop Chrome) | جی ہاں (PWA) |
| Backend required | **None** — static files only | کوئی سرور نہیں، صرف اسٹیٹک فائلیں |

---

<a id="sec-2"></a>

## 2. What This App Does | یہ ایپ کیا کرتی ہے

**English.**

- Searches a 221,899-entry topic index in milliseconds and highlights every matched word.
- Understands a family of Urdu punctuation symbols that behave like regular expressions, so you can search roots, partial spellings, optional letters, word distance, alternatives and whole words.
- Expands Urdu fiqhi terms with synonyms automatically across the full shared-synonym graph (e.g. `نماز` also finds `صلوۃ`, `صلاۃ`; `جنت` also finds `بہشت`, `فردوس`; `روزوں` also finds `روزہ`, `صوم`, `صیام`), with Urdu inflection and Arabic article prefix handling.
- Supports an independent **English synonyms** toggle (`engsyn`): English words are expanded with case-insensitive, whole-word, plural/inflection-aware English fiqh synonyms (e.g. `prayer` → `salah`, `salat`, `namaz`, `praying`; multi-word terms like `blood money`, `ritual bath`, `prayer times` are merged up to 3 words). It works alongside both bilingual and English-direct search.
- Converts English queries to Urdu when English mode is off (e.g. `zakat on gold` → Urdu terms), and searches English/PDF file names directly when English mode is on.
- Ignores Arabic/Urdu diacritics and unifies letter variants (`ي/ی`, `ہ/ۃ/ھ/ه`, `ك/ک`, `آ/أ/إ/ٱ/ا`, `ؤ/و`) so spelling differences do not hide results.
- Lets you search words in any order, or force exact adjacency by turning "ترتیب نظرانداز" off.
- Has a literal "حرف بہ حرف" mode for exact text, and a debounced "فوری تلاش" live mode.
- Filters an existing result set a second time without re-running the whole search.
- Sorts results by original order, book name, page, or shortest title.
- Exports results as TXT, CSV or a standalone HTML report, or sends them to the printer / Save as PDF.
- Keeps recent searches (click to repeat, × or right-click to remove).
- Provides a searchable directory of all 620 books with a per-book table of contents, page numbers, and a "search only this book" filter.
- Searches 32,703 YouTube fatwa videos and timestamped Q&A segments in the same engine (Urdu, English, Roman Urdu, Bengali, Hindi and Pashto), filters them by channel or mufti, and opens them at the exact timestamp in the built-in fullscreen player.
- Opens the referenced PDF page inside the app (iframe), in a new tab, in fullscreen, or via the book's TOC. You can attach a local PDF folder so copyrighted files never leave your computer.
- Saves bookmarks with categories and personal notes, tracks recently viewed rulings, searches them, deletes them, exports them as JSON/TXT/HTML, and backs up/restores everything as one versioned JSON file (`version: 3`).
- Includes a Fiqh Glossary, Synonym Explorer & interactive Zakat / Shar'i Measures calculator (`Alt+T`), live search suggestions, Results-by-Book breakdown, and Google-like "کیا آپ یہ چاہتے تھے؟ / یہ تلاش بھی آزمائیں" alternatives for few- or zero-result searches.
- Supports light, sepia and dark themes, adjustable font size (15–28 px), configurable batch sizes (25/50/100/200), persisted search toggles, and four Urdu/UI font families (`Jameel Noori Nastaleeq`, `Noto Nastaliq Urdu`, `Calibri`, `System UI`).
- Works as an installable PWA with an offline app shell; the data file is excluded from the service-worker cache and handled separately through localForage.
- Includes a dedicated help page (`help.html`) and an in-app operator/shortcut sheet, plus an upgraded video player (`vid.html`) with local video file picker and inline YouTube embed support.
- Is fully responsive: desktop top navigation, mobile bottom tab bar, touch-friendly sheets and modals.

**اردو۔**

- 2,21,899 اندراجات کے اشاریہ کو ملی سیکنڈوں میں تلاش کرتی ہے اور ہر ملے ہوئے لفظ کو نمایاں کرتی ہے۔
- اردو رموزِ اوقاف کی ایسی علامات سمجھتی ہے جو ریگولر ایکسپریشن کی طرح کام کرتی ہیں، یعنی آپ جڑ، ادھوری ہجے، اختیاری حرف، حروف کا فاصلہ، متبادل الفاظ اور مکمل لفظ تلاش کر سکتے ہیں۔
- اردو فقہی اصطلاحات کے مترادفات خود بخود شامل کرتی ہے (مثلاً `نماز` سے `صلوۃ`، `صلاۃ`؛ `جنت` سے `بہشت`، `فردوس`؛ `روزوں` سے `روزہ`، `صوم`، `صیام`)، اور اردو صرفی تبدیلیوں / الفاظ کے سابقے بھی سمجھتی ہے۔
- **انگریزی مترادفات** کا الگ ٹوگل انگریزی الفاظ کے ہم معنی فقہی اصطلاحات بھی شامل کرتا ہے (مثلاً `prayer` سے `salah`، `salat`، `namaz`، `praying`؛ `blood money`، `ritual bath`، `prayer times` جیسے دو/تین لفظوں کے فقہی مترادف بھی)؛ یہ اردو اور انگریزی سرچ دونوں کے ساتھ کام کرتا ہے۔
- انگریزی موڈ بند ہونے پر انگریزی/رومن اردو سوال کو اردو میں بدلتی ہے (مثلاً `zakat on gold`، `fajar ki namaz`، `wdu ka treqa`)، معمولی املا کی غلطیاں درست کرتی ہے، اور انگریزی موڈ آن ہونے پر انگریزی الفاظ اور PDF فائل نام براہِ راست تلاش کرتی ہے۔
- اعراب نظرانداز کرتی ہے اور حروف کی مختلف شکلیں (`ي/ی`، `ہ/ۃ/ھ/ه`، `ك/ک`، `آ/أ/إ/ٱ/ا`، `ؤ/و`) یکساں کرتی ہے تاکہ ہجے کا فرق نتائج چھپا نہ دے۔
- الفاظ کی ترتیب سے آزاد تلاش کرتی ہے، یا "ترتیب نظرانداز" بند کر کے بالکل متصل الفاظ تلاش کرتی ہے۔
- بالکل ویسا ہی متن ڈھونڈنے کے لیے "حرف بہ حرف" موڈ اور رُک کر تلاش کرنے والا "فوری تلاش" موڈ موجود ہے۔
- موجودہ نتائج کو دوبارہ فلٹر کرتی ہے، پوری تلاش دوبارہ چلانے کی ضرورت نہیں۔
- نتائج کو اصل ترتیب، کتاب کے نام، صفحہ نمبر یا مختصر عنوان کے مطابق ترتیب دیتی ہے۔
- نتائج کو TXT، CSV یا الگ HTML رپورٹ میں ایکسپورٹ کرتی ہے، یا پرنٹ / Save as PDF کرتی ہے۔
- حالیہ تلاش محفوظ رکھتی ہے (کلک سے دوبارہ، × یا دائیں کلک سے حذف)۔
- تمام 620 کتب کی تلاش کے قابل ڈائریکٹری، ہر کتاب کی فہرستِ مضامین، صفحہ نمبر اور "صرف اسی کتاب میں تلاش" فلٹر دیتی ہے۔
- متعلقہ PDF صفحہ ایپ کے اندر، نئے ٹیب میں، فل اسکرین میں یا کتاب کی فہرست کے ذریعے کھولتی ہے۔ آپ اپنا لوکل PDF فولڈر منسلک کر سکتے ہیں تاکہ کاپی رائٹ والی فائلیں کمپیوٹر سے باہر نہ جائیں۔
- بک مارکس مع زمرہ جات اور ذاتی نوٹس، حالیہ مطالعہ (Recently Viewed)، تلاش، حذف، JSON/TXT/HTML ایکسپورٹ اور مکمل بیک اپ/بحالی (`version: 3`) کی سہولت دیتی ہے۔
- فقہی لغت، 334 مترادفات ڈائریکٹری، حسابِ زکوۃ و شرعی اوزان (`Alt+T`)، خودکار تلاش تجاویز، نتائج بلحاظ کتب کی سہولت، اور کم/بغیر نتائج پر **"کیا آپ یہ چاہتے تھے؟ / یہ تلاش بھی آزمائیں"** تجاویز فراہم کرتی ہے۔
- روشن، مطالعہ (Sepia) اور تاریک تھیم، فونٹ سائز (15–28 px)، فی صفحہ نتائج کی تعداد (25/50/100/200)، محفوظ رہنے والے سرچ ٹوگلز اور چار فونٹ فیملیاں (`Jameel Noori Nastaleeq`، `Noto Nastaliq Urdu`، `Calibri`، `System UI`) فراہم کرتی ہے۔
- انسٹال ہونے والی PWA کی طرح آف لائن شیل کے ساتھ کام کرتی ہے؛ ڈیٹا فائل سروس ورکر کیش سے الگ رکھی جاتی ہے اور localForage سے سنبھالی جاتی ہے۔
- الگ رہنمائی صفحہ (`help.html`)، ایپ کے اندر علامات/شارٹ کٹ شیٹ، اور یوٹیوب ایمبیڈ و لوکل ویڈیو فائل چننے والے ویڈیو پلیئر (`vid.html`) شامل ہے۔
- مکمل ریسپانسیو ہے: کمپیوٹر پر اوپر نیویگیشن، موبائل پر نیچے ٹیب بار، چھونے کے لیے آسان شیٹس اور موڈلز۔

---

<a id="sec-3"></a>

## 3. Collection & Data | مجموعہ اور ڈیٹا

**English.** `data.AM` is a UTF-8 text file. Each line is one record in this exact shape:

```html
<a href="../PDF/BOOK_NAME.pdf#page=12">موضوع : کتاب کا نام صفحہ: 12</a>
```

- `href` → relative PDF path plus `#page=N` (the page to open).
- Visible text → `topic : book title صفحہ: page`.
- The parser also accepts plain text lines, strips any other HTML, and supports `--1--` as an alternative record separator. If no separator is present, lines are split on `\n`.
- During indexing the app groups records by PDF file name into book objects, computes a normalized search string (diacritics removed, letter variants unified), and sorts books by title.
- Each record knows its `topic`, `bookTitle`, `page`, `href`, raw text, normalized text and book index. The runtime keeps about 222k of these records in memory; this is why indexing shows brief progress on the very first search after a load.

The repository intentionally **does not ship the PDFs** (copyright). Only the index and a placeholder `PDF/some.txt` are included. You supply the PDF folder, or attach it locally from Settings. The app's default PDF base path is `../PDF/`.

**اردو۔** `data.AM` ایک UTF-8 ٹیکسٹ فائل ہے۔ ہر سطر ایک اندراج ہے، اس شکل میں:

```html
<a href="../PDF/BOOK_NAME.pdf#page=12">موضوع : کتاب کا نام صفحہ: 12</a>
```

- `href` → PDF کا نسبتاً راستہ اور `#page=N` (کھولنے والا صفحہ)۔
- نظر آنے والا متن → `موضوع : کتاب کا نام صفحہ: صفحہ`۔
- پارسر سادہ متنی سطریں بھی قبول کرتا ہے، دوسرا HTML ہٹا دیتا ہے، اور `--1--` کو متبادل ریکارڈ جداکار کے طور پر بھی سمجھتا ہے۔ جداکار نہ ہو تو سطروں کو `\n` پر تقسیم کیا جاتا ہے۔
- اشاریہ بناتے وقت ایپ اندراجات کو PDF فائل نام کے مطابق کتابوں میں گروپ کرتی ہے، ہر اندراج کے لیے اعراب سے پاک اور حروف کو یکساں کرنے والی تلاش کی سطر بناتی ہے، اور کتابوں کو نام کے مطابق ترتیب دیتی ہے۔
- ہر اندراج اپنا `topic`، `bookTitle`، `page`، `href`، اصل متن، نارمل متن اور کتاب کا نمبر رکھتا ہے۔ رن ٹائم تقریباً 2,22,000 اندراجات یادداشت میں رکھتا ہے؛ اسی لیے لوڈ کے بعد پہلی تلاش پر مختصر اشاریہ سازی دکھائی جاتی ہے۔

ریپوزٹری میں PDFs جان بوجھ کر **شامل نہیں** (کاپی رائٹ)۔ صرف اشاریہ اور نمونہ `PDF/some.txt` موجود ہے۔ PDF فولڈر آپ فراہم کرتے ہیں یا سیٹنگز سے لوکل فولڈر منسلک کرتے ہیں۔ ڈیفالٹ PDF راستہ `../PDF/` ہے۔

### 3.1 YouTube fatwa video dataset | یوٹیوب فتوی ویڈیوز کا ڈیٹا

**English.** `youtubeFatwaVidoes.AM` is the raw scrape of **32,703 YouTube fatwa videos and timestamped Q&A segments** (**12,965 unique videos**, **19,942 timestamped segments**, **31 channels**, **24 scholars**; one HTML-escaped anchor per line):

```html
&lt;a href=&quot;https://www.youtube.com/watch?v=VIDEO_ID&quot;&gt;Title | Channel | Clip No English title&#9;Short Clip # N Urdu title مفتی ...&lt;/a&gt;
```

The raw file mixes 4–5 different title layouts (Roman Urdu title, channel, English translation, Urdu title, clip number, scholar), so it is normalized at build time by `build/scripts/build-youtube-dataset.js`:

```bash
node build/scripts/build-youtube-dataset.js
```

The script writes `youtube_fatwa_videos.js` (`window.YOUTUBE_FATWA_VIDEOS`, schema `v: 2`) with, for every entry: the YouTube id, the Urdu/Indic title, the Roman Urdu title, the English title, the channel, the scholar, the short-clip number, session/extra text, and the start timestamp in seconds (`&t=Ns` preserved!). The app loads that file lazily, merges the videos into the corpus as `kind: "video"` and therefore searches them with the same engine (Urdu, English and Roman Urdu), highlighting, bookmarking (with timestamp preserved), export and share features. A dedicated source filter (**یوٹیوب ویڈیوز**) and the full-viewport in-app video browser (multi-word search, channel filter, scholar filter, sorting including timestamped entries, and thumbnail grid) are available from the **ویڈیوز** button. Clicking a video opens the full-viewport built-in player (responsive flex layout so the video stays completely visible even on small PCs) jumping straight to the exact timestamp, with a button for the standalone `vid.html` player page, copy-link, fullscreen toggle, and a direct YouTube link. Closing the player sends `stopVideo` and removes all iframes immediately so audio/video never keep playing. Offline UX clearly shows online/offline status pills, an offline notice banner, placeholder thumbnails, "انٹرنیٹ درکار" badges, an offline player panel with retry/copy/local-file options, and automatic playback resume when connectivity returns.

**Offline behaviour.** The video index itself is a local file, so browsing and searching videos works without internet. While offline the app shows an "آف لائن" notice in the video browser, replaces thumbnails with placeholders, tags video results with **انٹرنیٹ درکار**, and the player shows an offline panel with a retry button — as soon as the connection returns the pending video resumes automatically.

**اردو۔** `youtubeFatwaVidoes.AM` میں **32,703 یوٹیوب فتوی ویڈیوز اور ٹائم اسٹیمپ والے سوالات** کا خام ڈیٹا ہے (**12,965 منفرد ویڈیوز**، **19,942 ٹائم اسٹیمپ والے حصے**، **31 چینلز**، **24 مفتیان**؛ ہر سطر ایک اینکر ٹیگ)۔ اس میں عنوان، چینل، انگریزی ترجمہ، اردو عنوان، کلپ نمبر، سیشن کا نام، ٹائم اسٹیمپ اور مفتی کا نام مختلف ترتیب میں آتا ہے، اس لیے `build/scripts/build-youtube-dataset.js` اسے صاف ستھرا کر کے `youtube_fatwa_videos.js` بناتا ہے۔ ایپ یہ فائل لوڈ کر کے ویڈیوز کو اصل اشاریہ کے ساتھ ملاتی ہے، تاکہ اردو، انگریزی اور رومن اردو میں تلاش کی جا سکے۔ **ویڈیوز** بٹن سے فل اسکرین ویڈیوز فہرست (چینل، مفتی، ٹائم اسٹیمپ، عنوان کے لحاظ سے) کھل جاتی ہے اور کلک کرنے پر ایپ کے اندر ہی فل اسکرین ویڈیو پلیئر کھل جاتا ہے جو درست ٹائم اسٹیمپ سے شروع ہوتا ہے اور بند کرتے ہی فوری رک جاتا ہے۔ انٹرنیٹ نہ ہونے پر فہرست اور تلاش کام کرتی ہے اور واضح آف لائن پیغام نظر آتا ہے۔

---

<a id="sec-4"></a>

## 4. Feature Tour (all modules) | مکمل خصوصیات

### 4.1 Header & Brand Bar | ہیڈر اور برانڈ بار

**English.** Shows the app icon, title "فتاویٰ و فقہ سرچ انجن", and a live badge with the number of indexed issues and books (e.g. `2,21,900 مسائل • 620 کتب`). Desktop navigation has: **کتب** with a count badge, **بک مارکس** with a count badge, **لغت و اوزان** (`Alt+T`), **سیٹنگز**, **رہنمائی**, and a **تھیم** toggle that cycles light → sepia → dark. On small screens, the first three move to the bottom tab bar while **لغت و اوزان**, **رہنمائی**, and **تھیم** remain accessible in the header.

**اردو۔** ایپ کا آئیکن، عنوان "فتاویٰ و فقہ سرچ انجن" اور اندراجات/کتب کی تعداد والا بیج دکھاتا ہے (مثلاً `2,21,900 مسائل • 620 کتب`)۔ کمپیوٹر پر نیویگیشن: **کتب** (گنتی کے ساتھ)، **بک مارکس** (گنتی کے ساتھ)، **لغت و اوزان** (`Alt+T`)، **سیٹنگز**، **رہنمائی** اور **تھیم** بٹن جو روشن → مطالعہ → تاریک بدلتا ہے۔ چھوٹی اسکرین پر پہلے تین نیچے ٹیب بار میں چلے جاتے ہیں جبکہ **لغت و اوزان**، **رہنمائی** اور **تھیم** اوپر موجود رہتے ہیں۔

### 4.2 Search Card | سرچ کارڈ

**English.** A large RTL search field with autofocus, live keyboard-navigable autocomplete suggestions (from history, starter topics, synonyms and Islamic English terms), a clear (×) button, a "علامات" drawer toggle, and a **تلاش** button. Below it sits the toggle strip: **مترادفات**, **انگریزی سرچ**, **انگریزی مترادفات**, **اعراب نظرانداز**, **ترتیب نظرانداز**, **حرف بہ حرف**, **فوری تلاش**, plus **کتاب منتخب کریں**. Each toggle has a green active state and its preference is saved across reloads (`maktab_toggles_v1`). Enter runs the search and records it in history.

- **Synonyms** (on by default) and **English search** are mutually exclusive: enabling one disables the other.
- **English synonyms** is independent: it can be combined with either mode, applies to Latin query tokens, supports plurals/inflections and multi-word terms, and is ignored in exact mode or on excluded tokens.
- **Any order** (on by default) requires every word or grouped expression to appear somewhere in the record; turning it off joins words in typed order.
- **Exact mode** bypasses operators, synonyms, translation and normalization of letters; it searches the literal typed text (diacritics option still applies).
- **Live search** runs a new search 280 ms after you stop typing.

**اردو۔** بڑا RTL سرچ باکس، خودکار فوکس، ٹائپ کرتے ہی تجاویز (حالیہ، مقبول موضوعات، مترادفات اور انگریزی اصطلاحات)، صاف (×) بٹن، "علامات" دراز اور **تلاش** بٹن۔ نیچے ٹوگل پٹی: **مترادفات**، **انگریزی سرچ**، **انگریزی مترادفات**، **اعراب نظرانداز**، **ترتیب نظرانداز**، **حرف بہ حرف**، **فوری تلاش** اور **کتاب منتخب کریں**۔ ہر ٹوگل کی فعال حالت سبز ہے اور یہ ترجیحات براؤزر میں محفوظ رہتی ہیں۔ Enter سے تلاش چلتی ہے اور سرگزشت میں محفوظ ہوتی ہے۔

- **مترادفات** (ڈیفالٹ آن) اور **انگریزی سرچ** ایک ساتھ نہیں چل سکتے: ایک آن کرنے سے دوسرا بند ہو جاتا ہے۔
- **انگریزی مترادفات** الگ ٹوگل ہے: اردو یا انگریزی سرچ کسی کے ساتھ بھی آن رہ سکتا ہے، انگریزی الفاظ کے صرفی/جمع شکلوں اور دو/تین لفظوں کے فقہی مترادفات کو سمجھتا ہے، اور حرف بہ حرف یا خارج شدہ الفاظ پر لاگو نہیں ہوتا۔
- **ترتیب نظرانداز** (ڈیفالٹ آن) میں ہر لفظ یا گروپ کا کہیں موجود ہونا ضروری ہے؛ بند کرنے پر الفاظ لکھی ترتیب میں ملنے چاہئیں۔
- **حرف بہ حرف** میں علامات، مترادفات، ترجمہ اور حروف کی یکسانی سب نظرانداز ہو کر بالکل لکھا ہوا متن تلاش ہوتا ہے (اعراب کا آپشن پھر بھی لاگو رہتا ہے)۔
- **فوری تلاش** ٹائپ کرنا روکنے کے 280 ملی سیکنڈ بعد خود بخود تلاش چلاتی ہے۔

### 4.3 Operator Drawer | علامات کی دراز

**English.** A row of 16 one-tap chips inserts a symbol at the cursor: `۔ ، ' ؎ ؟ ؛ ٓ : ٪ ٭ / & - " () !`. Each chip has a tooltip explaining its meaning, and the same reference appears in the in-app help modal and in `help.html`, with clickable sample queries that run immediately.

**اردو۔** 16 بٹنوں کی قطار جو کرسر کی جگہ علامت لگاتی ہے: `۔ ، ' ؎ ؟ ؛ ٓ : ٪ ٭ / & - " () !`۔ ہر بٹن پر اس کا مطلب ٹول ٹپ میں ہے، اور یہی جدول ایپ کی رہنمائی اور `help.html` میں بھی ہے، جہاں نمونہ سوالات پر کلک کر کے فوراً تلاش چلائی جا سکتی ہے۔

### 4.4 Recent Searches | حالیہ تلاش

**English.** The "حالیہ" strip stores up to 25–30 recent queries in the browser. Click a chip to re-run it; press the small × or right-click the chip to delete one; **صاف** removes all. History is included in the JSON backup.

**اردو۔** "حالیہ" پٹی براؤزر میں 25–30 حالیہ سوالات محفوظ رکھتی ہے۔ چپ پر کلک سے دوبارہ تلاش، چھوٹے × یا دائیں کلک سے ایک حذف، **صاف** سے سب حذف۔ سرگزشت JSON بیک اپ میں شامل ہوتی ہے۔

### 4.5 Home / Empty State | ہوم اسکرین

**English.** When no query is active, the results area shows:
- A five-cell statistics strip: total issues, verified books, Urdu synonym groups, English synonym groups, English-to-Urdu terms.
- Ten starter topic chips: نماز، زکوۃ، طلاق، وراثت، قربانی، اعتکاف، بینکاری، وضو، حج، جنازہ.
- "منتخب مسائل (Random Highlights)" — 18 random records with a **نئے مسائل دکھائیں** shuffle button.

**اردو۔** جب کوئی سوال فعال نہ ہو تو نتائج کی جگہ یہ دکھاتی ہے:
- پانچ خانے: کل فتاویٰ و مسائل، مستند کتب، اردو مترادف گروپس، انگریزی مترادف گروپس، انگریزی تا اردو اصطلاحات۔
- دس مقبول موضوعات: نماز، زکوۃ، طلاق، وراثت، قربانی، اعتکاف، بینکاری، وضو، حج، جنازہ۔
- "منتخب مسائل (Random Highlights)" — 18 بے ترتیب اندراجات اور **نئے مسائل دکھائیں** بٹن۔

### 4.6 Results Area | نتائج کا حصہ

**English.** The result bar shows `Total Result: N`, search time in milliseconds (plus translated Urdu preview when English→Urdu runs), **بلحاظ کتب** (Results Breakdown by Book), and **لنک کاپی** (Share Search Link). Every row contains:
- A sequence number and the highlighted record text (yellow marks for query matches, green marks for secondary-filter matches).
- The book name as a clickable button that filters to that book, a page tag (`صفحہ 12`), and a PDF filename badge when searching in English-direct mode.
- Actions: **کھولیں** (opens the PDF/video), **فہرست** (opens that book's TOC at the page), **حوالہ کاپی** (copies `topic — book، صفحہ N` to the clipboard), **☆ بک مارک / ★ محفوظ** (toggle bookmark).

Results load in configurable batches (`25 / 50 / 100 / 200`, default 50). **مزید دکھایئے (loaded / total)** appends the next batch; scrolling within 250 px of the bottom auto-loads the next batch, and a floating **▲ اوپر** button scrolls back to the top. Empty searches with an active book filter display that book's full topic list; otherwise they show a friendly "کوئی نتیجہ نہیں ملا" state with a suggestion to change words or toggle options.

**اردو۔** نتائج کی پٹی `Total Result: N`، تلاش کا وقت ملی سیکنڈوں میں (انگریزی سے اردو ترجمے کی تفصیل سمیت)، **بلحاظ کتب** اور **لنک کاپی** بٹن دکھاتی ہے۔ ہر سطر میں:
- نمبر اور نمایاں متن (سوال کے ملے حصے پیلے، دوبارہ فلٹر کے ملے حصے سبز)۔
- کتاب کا نام بطور بٹن جو صرف اسی کتاب میں نتائج دکھاتا ہے، صفحہ ٹیگ (`صفحہ 12`) اور انگریزی سرچ میں PDF فائل کا نام۔
- بٹن: **کھولیں** (PDF/ویڈیو)، **فہرست** (اسی کتاب کی فہرست اسی صفحہ پر)، **حوالہ کاپی** (`موضوع — کتاب، صفحہ N` کلپ بورڈ پر)، **☆ بک مارک / ★ محفوظ**۔

نتائج قابلِ انتخاب بچوں (`25 / 50 / 100 / 200`، ڈیفالٹ 50) میں لوڈ ہوتے ہیں۔ **مزید دکھایئے (لوڈ شدہ / کل)** اگلا بچہ لاتا ہے؛ نیچے سے 250 px کے اندر اسکرول کرنے پر خود بخود اگلا بچہ لوڈ ہوتا ہے اور **▲ اوپر** بٹن واپس اوپر لے جاتا ہے۔ کتاب فلٹر فعال ہونے پر خالی تلاش میں اسی کتاب کے تمام عنوانات دکھائے جاتے ہیں؛ عام خالی تلاش پر "کوئی نتیجہ نہیں ملا" اور الفاظ/آپشن بدلنے کی تجویز دکھائی جاتی ہے۔

### 4.7 Filter, Sort & Export | فلٹر، ترتیب اور ایکسپورٹ

**English.**
- **Filter box** (`Alt+F`): enabled once results exist; re-filters only the current matches, highlights its own hits in green, and shows `Total Result: X (از Y)`. Clearing it restores all matches. It supports the same operator syntax.
- **Sort menu**: اصل ترتیب (original index order), نام کتاب, صفحہ نمبر, مختصر عنوان (shortest raw text first).
- **Export menu**: ٹیکسٹ (.txt), CSV شیٹ (.csv — UTF-8 with BOM, columns: Topic, Book, Page, PDF), HTML رپورٹ (standalone RTL page), پرنٹ / PDF (browser print; a print stylesheet hides buttons, modals and the tab bar, and keeps rows from splitting across pages).

**اردو۔**
- **فلٹر باکس** (`Alt+F`): نتائج آنے پر فعال ہوتا ہے؛ صرف موجودہ نتائج کو دوبارہ چھانتا ہے، اپنے ملے حصے سبز کرتا ہے اور `Total Result: X (از Y)` دکھاتا ہے۔ خالی کرنے پر سب نتائج واپس۔ یہ بھی وہی علامات قبول کرتا ہے۔
- **ترتیب**: اصل ترتیب، نام کتاب، صفحہ نمبر، مختصر عنوان (سب سے مختصر متن پہلے)۔
- **ایکسپورٹ**: ٹیکسٹ (.txt)، CSV شیٹ (.csv — UTF-8 مع BOM، خانے: Topic, Book, Page, PDF)، HTML رپورٹ (الگ RTL صفحہ)، پرنٹ / PDF (براؤزر کا پرنٹ؛ پرنٹ اسٹائل بٹن، موڈل اور ٹیب بار چھپا دیتا ہے اور سطروں کو صفحوں میں نہیں توڑتا)۔

### 4.8 Books Directory | کتب ڈائریکٹری

**English.** `کتب` (`Alt+L`) opens a two-pane workspace with category filter chips (`سب کتب`, `فتاویٰ`, `فقہ و اصول`, `عبادات`, `نکاح و طلاق`, `معاملات و جدید`) and a sort selector (alphabetical / most entries / fewest entries):
- **Left:** searchable list of all 620 books with topic counts and PDF filename sub-labels. Search matches both the Urdu title and the PDF file name, and is diacritic/letter-normalized.
- **Right:** the selected book's table of contents, sorted by page, with per-entry page tags and **کھولیں**. The TOC has its own search box. The row matching the current page is highlighted and scrolled into view. **صرف اس کتاب میں تلاش** sets a book filter and closes the dialog.
- When a book filter is active, a strip under the search card shows `محدود کتاب: …` with a **ختم کریں ×** button.

**اردو۔** `کتب` (`Alt+L`) زمرہ جاتی فلٹرز (سب کتب، فتاویٰ، فقہ و اصول، عبادات، نکاح و طلاق، معاملات و جدید) اور ترتیب مینو (حروفِ تہجی / زیادہ مسائل / کم مسائل) کے ساتھ دو حصوں والا خانہ کھولتا ہے:
- **بائیں:** تمام 620 کتب کی تلاش کے قابل فہرست، ہر کتاب کے عنوانات کی گنتی اور PDF فائل نام کے ساتھ۔ تلاش اردو عنوان اور PDF فائل نام دونوں پر چلتی ہے، اعراب/حروف کی یکسانی کے ساتھ۔
- **دائیں:** منتخب کتاب کی فہرستِ مضامین، صفحہ کے مطابق ترتیب، ہر اندراج کے صفحہ ٹیگ اور **کھولیں** کے ساتھ۔ فہرست کا اپنا سرچ باکس ہے۔ موجودہ صفحہ والی سطر نمایاں اور اسکرول ہو کر سامنے آتی ہے۔ **صرف اس کتاب میں تلاش** کتاب فلٹر لگا کر خانہ بند کرتا ہے۔
- کتاب فلٹر فعال ہو تو سرچ کارڈ کے نیچے `محدود کتاب: …` اور **ختم کریں ×** دکھائی دیتا ہے۔

### 4.9 PDF Viewer | PDF ویور

**English.** Clicking a result opens a modal with the book title and page. It offers:
- An embedded iframe of the PDF at `#page=N`, plus **Page `-` / `+` / Go-to-Page** controls in the header.
- **☆ بک مارک / ★ محفوظ**, **صفحے کے مسائل** (collapsible panel listing indexed topics on the current and adjacent pages), **⛶ فل اسکرین** (Fullscreen API), **نئے ٹیب میں**, **فہرستِ کتاب**, **× بند**.
- Automatic missing-PDF detection (`HEAD` check for same-origin URLs) showing a clean fallback overlay with one-click local PDF folder attachment, same-page topics, and TOC buttons instead of a broken 404 frame.
- A notice explaining where the file is loading from; it says when a local folder is in use, otherwise it shows the resolved path and suggests attaching a local folder or viewing same-page topics. The notice can be dismissed.
- Closing the modal resets the iframe and exits fullscreen.

Path resolution order: online `http(s)` href → attached local PDF file (matched by file name, exposed through an object URL) → `localStorage` PDF base (`../PDF/` by default) + file name + `#page`.

If an entry's link is a YouTube URL, the app opens `vid.html` in a centered popup instead of the PDF viewer.

**اردو۔** نتیجے پر کلک کرنے سے کتاب کے نام اور صفحہ کے ساتھ موڈل کھلتا ہے:
- PDF کا اندرونی فریم `#page=N` پر، اور ہیڈر میں **پچھلا / اگلا صفحہ** اور براہِ راست صفحہ نمبر بدلنے کی سہولت۔
- **☆ بک مارک / ★ محفوظ**، **صفحے کے مسائل** (اسی صفحے و قرب و جوار کے مسائل دکھانے والا پینل)، **⛶ فل اسکرین**, **نئے ٹیب میں**, **فہرستِ کتاب**, **× بند**۔
- اگر PDF فائل سرور پر موجود نہ ہو تو 404 صفحے کے بجائے صاف پیغام کھلتا ہے جہاں سے فوراً لوکل PDF فولڈر منسلک کرنے، صفحے کے مسائل دیکھنے یا کتاب کی فہرست کھولنے کی سہولت ملتی ہے۔
- ایک اطلاع بتاتی ہے کہ فائل کہاں سے لوڈ ہو رہی ہے؛ لوکل فولڈر ہو تو اس کی اطلاع، ورنہ راستہ اور لوکل فولڈر منسلک کرنے یا صفحے کے مسائل دیکھنے کی تجویز۔ اطلاع بند کی جا سکتی ہے۔
- موڈل بند کرنے پر فریم ری سیٹ اور فل اسکرین ختم ہو جاتا ہے۔

راستہ تلاش کی ترتیب: آن لائن `http(s)` لنک → منسلک لوکل PDF فائل (نام سے، object URL کے ذریعے) → `localStorage` میں محفوظ PDF بیس (`../PDF/` ڈیفالٹ) + فائل نام + `#page`۔

اگر اندراج کا لنک یوٹیوب ہو تو PDF کی بجائے `vid.html` ایک مرکزی پاپ اپ میں کھلتا ہے۔

### 4.10 Local PDF Folder | لوکل PDF فولڈر

**English.** Settings → **کمپیوٹر سے لوکل PDF فولڈر منتخب کریں** uses a directory picker (`webkitdirectory`). Every `.pdf` is indexed by lower-case file name in memory and opened through `URL.createObjectURL`. Nothing is uploaded or copied; the browser only gets temporary read access. A status line reports how many PDFs were attached. The mapping lasts for the current session (re-attach after a full reload).

**اردو۔** سیٹنگز → **کمپیوٹر سے لوکل PDF فولڈر منتخب کریں** ڈائریکٹری پکر (`webkitdirectory`) استعمال کرتا ہے۔ ہر `.pdf` فائل کا نام یادداشت میں محفوظ ہوتا ہے اور `URL.createObjectURL` سے کھلتا ہے۔ کچھ اپلوڈ یا کاپی نہیں ہوتا؛ براؤزر کو صرف عارضی پڑھنے کی اجازت ملتی ہے۔ اسٹیٹس لائن بتاتی ہے کہ کتنی PDF منسلک ہوئیں۔ یہ تعلق موجودہ سیشن تک رہتا ہے (مکمل ری لوڈ کے بعد دوبارہ منسلک کریں)۔

### 4.11 Bookmarks, Notes & Recently Viewed | بک مارکس، نوٹس اور حالیہ مطالعہ

**English.** Any result can be bookmarked (`☆`) from results or the PDF viewer, storing its raw text, topic, book title, PDF name, page, href, category (`عام`), empty note and ISO timestamp. The badge in the header and mobile tab bar updates instantly and stays in sync with visible result buttons. The bookmarks dialog (`Alt+B`) offers two tabs — **محفوظ شدہ** and **حالیہ مطالعہ** (up to 40 recently opened rulings in `maktab_recent_v1`) — plus:
- Full-text search over bookmark text, book title and notes (normalized), plus category filter (`عام`, `عبادات`, `معاملات`, `نکاح و طلاق`, `تحقیق`).
- Per-bookmark category selector and a free-text **ذاتی نوٹ** field with debounced auto-save and toast confirmation.
- **کھولیں**, **حوالہ کاپی**, **حذف کریں**.
- **ایکسپورٹ** (JSON, TXT or HTML), **سب صاف** (with confirmation).
Bookmarks persist in `localStorage` (`maktab_bookmarks_v2`) and are included in the full backup.

**اردو۔** کسی بھی نتیجے یا PDF ویور سے بک مارک (`☆`) محفوظ کیا جا سکتا ہے؛ اس میں متن، موضوع، کتاب، PDF نام، صفحہ، href، زمرہ (`عام`)، خالی نوٹ اور وقت محفوظ ہوتا ہے۔ ہیڈر، موبائل ٹیب بار اور نتائج کی سطروں پر بٹن فوراً اپ ڈیٹ رہتے ہیں۔ بک مارکس خانہ (`Alt+B`) دو ٹیب دیتا ہے — **محفوظ شدہ** اور **حالیہ مطالعہ** (حال ہی میں دیکھے گئے 40 مسائل) — اور یہ سہولیات:
- بک مارک متن، کتاب اور نوٹس میں مکمل تلاش (نارملائزڈ) اور زمرہ کے لحاظ سے فلٹر (`عام`، `عبادات`، `معاملات`، `نکاح و طلاق`، `تحقیق`)۔
- ہر بک مارک کے لیے زمرہ اور **ذاتی نوٹ** خانہ، ٹائپ کرتے ہی اور تبدیلی پر خودکار محفوظ اور اطلاع۔
- **کھولیں**, **حوالہ کاپی**, **حذف کریں**۔
- **ایکسپورٹ** (JSON، TXT یا HTML), **سب صاف** (تصدیق کے ساتھ)۔
بک مارکس `localStorage` (`maktab_bookmarks_v2`) میں رہتے ہیں اور مکمل بیک اپ میں شامل ہیں۔

### 4.12 Backup & Restore | بیک اپ اور بحالی

**English.**
- **بیک اپ ڈاؤن لوڈ (.json)** creates `fatawa-backup.json` with `version: 3`, export timestamp, all bookmarks (with categories & notes), recently viewed items, search history, search toggles, and settings (theme, font size, font family including Calibri, page size, PDF & video base paths).
- **بیک اپ بحال کریں (.json)** reads the file, validates JSON (supporting both v2 and v3 backups), then restores any valid sections/settings; a toast confirms, malformed files show an error. The data file itself is not part of the backup (it is downloadable separately from the repository), and local PDF attachment is not persisted.

**اردو۔**
- **بیک اپ ڈاؤن لوڈ (.json)** فائل `fatawa-backup.json` بناتی ہے جس میں `version: 3`، تاریخ، تمام بک مارکس (زمروں و نوٹس سمیت)، حالیہ مطالعہ، تلاش کی سرگزشت، تلاش ٹوگلز اور سیٹنگز (تھیم، فونٹ سائز، فونٹ فیملی بشمول Calibri، نتائج فی صفحہ، PDF و ویڈیو راستے) ہوتے ہیں۔
- **بیک اپ بحال کریں (.json)** فائل پڑھ کر JSON جانچتی ہے (v2 اور v3 دونوں بیک اپ سپورٹ ہیں)، پھر درست حصے/سیٹنگز بحال کرتی ہے؛ کامیابی پر اطلاع، خراب فائل پر غلطی۔ ڈیٹا فائل بیک اپ کا حصہ نہیں (وہ ریپوزٹری سے الگ ملتی ہے)، اور لوکل PDF تعلق محفوظ نہیں رہتا۔

### 4.13 Settings | سیٹنگز

**English.** Four cards:
1. **PDF فولڈر پاتھ** — editable base path with **محفوظ کریں** and **ڈیفالٹ** (`../PDF/`), plus the local folder picker and status.
2. **ظاہری شکل و فونٹ** — theme select (روشن/مطالعہ/تاریک), font-size slider 15–28 px with live label, font family (Jameel Noori Nastaleeq, Noto Nastaliq Urdu, **Calibri**, System UI), and **ترتیبات ڈیفالٹ کریں** (reset preferences).
3. **ڈیٹابیس و ایپ کیش** — live counts (issues, books, synonyms, and browser storage usage); **ایپ کیش صاف کر کے تازہ لوڈ کریں** (deletes all Cache API caches and unregisters service workers, then reloads); **data.AM دوبارہ لوڈ کریں** (clears the `db` flag and refetches, with confirmation); **کمپیوٹر سے .AM فائل لوڈ کریں**.
4. **بیک اپ و بحالی** — export and import as described above.

**اردو۔** چار کارڈ:
1. **PDF فولڈر پاتھ** — راستہ لکھیں، **محفوظ کریں** یا **ڈیفالٹ** (`../PDF/`)، اور لوکل فولڈر منتخب کرنے کی سہولت و اسٹیٹس۔
2. **ظاہری شکل و فونٹ** — تھیم (روشن/مطالعہ/تاریک)، فونٹ سائز سلائیڈر 15–28 px فوری لیبل کے ساتھ، فونٹ فیملی (Jameel Noori Nastaleeq، Noto Nastaliq Urdu، **Calibri**، System UI) اور **ترتیبات ڈیفالٹ کریں** بٹن۔
3. **ڈیٹابیس و ایپ کیش** — زندہ گنتیاں (مسائل، کتب، مترادفات اور براؤزر اسٹوریج کا استعمال)؛ **ایپ کیش صاف کر کے تازہ لوڈ کریں** (تمام Cache API کیش حذف اور سروس ورکر غیر رجسٹر، پھر ری لوڈ)؛ **data.AM دوبارہ لوڈ کریں** (تصدیق کے ساتھ `db` جھنڈا صاف کر کے دوبارہ حاصل)؛ **کمپیوٹر سے .AM فائل لوڈ کریں**۔
4. **بیک اپ و بحالی** — اوپر بیان کردہ ایکسپورٹ/امپورٹ۔

### 4.14 Themes, Typography & RTL | تھیم، فونٹ اور RTL

**English.** Three themes are implemented with CSS custom properties. The toggle button cycles them and the `<meta name="theme-color">` follows (green, brown, near-black) for mobile status bars. Font size maps to `--result-size`; font family maps to `--font-main`. All persistence is per-browser through `localStorage`. The document is `lang="ur" dir="rtl"`, with `dir="auto"` on text inputs and LTR for paths and code snippets. Print CSS forces a white background, black text, hides interactive chrome, and avoids breaking result rows.

**اردو۔** تین تھیم CSS کسٹم پراپرٹیز سے بنائے گئے ہیں۔ ٹوگل بٹن انہیں بدلتا ہے اور `<meta name="theme-color">` بھی ساتھ بدلتا ہے (سبز، بھورا، تقریباً سیاہ)۔ فونٹ سائز `--result-size` اور فونٹ `--font-main` سے جڑے ہیں۔ تمام ترجیحات ہر براؤزر میں `localStorage` سے محفوظ رہتی ہیں۔ دستاویز `lang="ur" dir="rtl"` ہے، متن کے خانے `dir="auto"`، راستے اور کوڈ LTR۔ پرنٹ CSS سفید پس منظر، سیاہ متن، چھپے بٹن اور نہ ٹوٹنے والی سطریں یقینی بناتا ہے۔

### 4.15 Mobile Experience | موبائل تجربہ

**English.** A fixed bottom tab bar provides **تلاش / کتب / محفوظ / سیٹنگز** with icons and a bookmark badge. Dialogs become bottom sheets with a drag handle. The layout collapses nav buttons, search tools wrap, tables and PDF frames stay usable, and `viewport-fit=cover` respects notches. The desktop-only nav buttons are hidden on phones, and opening a dialog highlights its matching tab.

**اردو۔** نیچے مستقل ٹیب بار: **تلاش / کتب / محفوظ / سیٹنگز**، آئیکن اور بک مارک بیج کے ساتھ۔ موڈل موبائل پر نیچے سے کھلنے والی شیٹ بن جاتے ہیں۔ نیویگیشن بٹن چھپ جاتے ہیں، سرچ ٹولز لپٹتے ہیں، جدولیں اور PDF فریم قابلِ استعمال رہتے ہیں، اور `viewport-fit=cover` نوچ کا خیال رکھتا ہے۔ ڈیسک ٹاپ والے بٹن فون پر چھپے رہتے ہیں اور موڈل کھلنے پر متعلقہ ٹیب نمایاں ہوتا ہے۔

### 4.16 Help & Learning | رہنمائی اور سیکھنا

**English.** **رہنمائی** opens a modal with an operator table whose examples are buttons that immediately run a sample query. It also lists shortcuts and links to the full `help.html` page and the YouTube tutorial playlist. `help.html` is a standalone RTL page with the complete operator table, "try it" links (`index.html?q=…`), tips for every toggle, and keyboard shortcuts. Because the app reads `?q=` on startup, any help link or shared URL can pre-fill and run a search.

**اردو۔** **رہنمائی** ایک موڈل کھولتی ہے جس میں علامات کا جدول ہے اور مثالیں بٹن ہیں جو فوراً نمونہ تلاش چلاتے ہیں۔ شارٹ کٹس، مکمل `help.html` اور یوٹیوب ٹیوٹوریل پلے لسٹ کے لنک بھی موجود ہیں۔ `help.html` الگ RTL صفحہ ہے جس میں مکمل جدول، "آزمائیں" لنک (`index.html?q=…`)، ہر ٹوگل کی تجاویز اور کی بورڈ شارٹ کٹس ہیں۔ ایپ شروع پر `?q=` پڑھتی ہے، اس لیے کوئی بھی لنک یا شیئر کیا URL تلاش پہلے سے بھر کر چلا سکتا ہے۔

### 4.17 Video Player | ویڈیو پلیئر

**English.** `vid.html` is a standalone player for video-linked index entries. It reads `?video=` (title) and `?ytube=` (optional YouTube URL), syncs your saved theme and font family (`maktab_theme`, `maktab_font_family`), shows **YouTube پر دیکھیں** and an inline **ایپ میں چلائیں (YouTube)** embed toggle when a link exists, offers playback speeds **1x, 1.25x, 1.5x, 1.8x, 2x**, keyboard shortcuts (`Space`, `←`/`→`, `F`), a local video file picker (so local `.mp4` files play even over `http://`/`https://`), and loads from a configurable folder base (`maktab_video_base`). A **واپس سرچ انجن** button returns to the app.

**اردو۔** `vid.html` ان اندراجات کے لیے الگ پلیئر ہے جن کا لنک ویڈیو ہے۔ یہ `?video=` (عنوان) اور `?ytube=` (اختیاری یوٹیوب لنک) پڑھتا ہے، محفوظ شدہ تھیم اور فونٹ فیملی لاگو کرتا ہے، لنک ہونے پر **یوٹیوب پر دیکھیں** اور ایپ میں ہی چلانے کا بٹن دکھاتا ہے، رفتار **1x, 1.25x, 1.5x, 1.8x, 2x**، کی بورڈ شارٹ کٹس (`Space`, `←`/`→`, `F`)، اور لوکل ویڈیو فائل منتخب کرنے کا بٹن دیتا ہے۔ قابلِ تبدیل فولڈر بیس (`maktab_video_base`) اور **واپس سرچ انجن** بٹن بھی موجود ہے۔

### 4.18 Offline / PWA | آف لائن / PWA

**English.** `manifest.webmanifest` declares `lang: "ur"`, `dir: "rtl"`, the name, short name, description, `start_url: ./index.html`, `display: standalone`, theme `#065f38`, background `#f4f7f4`, and a `224×222` icon. `sw.js` (cache `maktabatullah-v13`) precaches the app shell: `/`, `index.html`, `help.html`, `vid.html`, `jquery.min.js`, `localforage.js`, `fatawa.js`, `fatawa_eng.js`, `eng_synonyms.js`, `eng_ur_db.js`, `icon.png`, `manifest.webmanifest`. Fetch strategy:
- Only same-origin `GET` requests are handled.
- `.am` and `.pdf` requests are deliberately skipped (they are large / user-supplied).
- App shell requests (navigations, `.html`, `.js`, `.webmanifest`, `/`) use **network-first** with `{ ignoreSearch: true }` cache fallback and refresh the cache on success.
- Other same-origin assets use **cache-first** with runtime caching.
- On activate, old caches are deleted; `skipWaiting` + `clients.claim` apply updates quickly; the page reloads once on `controllerchange`.
- Registration happens only on `https:`, `localhost` or `127.0.0.1` and requests `sw.js?v=13`.

`localforage` stores the full 61.8 MB bilingual text under the key `QuranData` (saved as a Blob, with a raw-string fallback; `localStorage.maktabatullah_db = "4"` is set best-effort afterwards). On the next visit the app reads localForage **first** and only downloads `data.AM` if the cached value is missing or invalid — a failed settings-flag write can no longer trigger a re-download loop. Cache failures are logged to the console and shown as a toast. The first-load overlay shows percentage plus MB loaded / total, with **دوبارہ کوشش** and **data.AM فائل منتخب کریں** fallbacks. A local `.AM` file can also be loaded from Settings.

**اردو۔** `manifest.webmanifest` میں `lang: "ur"`، `dir: "rtl"`، نام، مختصر نام، تفصیل، `start_url: ./index.html`، `display: standalone`، تھیم `#065f38`، پس منظر `#f4f7f4` اور `224×222` آئیکن درج ہے۔ `sw.js` (کیش `maktabatullah-v13`) ایپ شیل پہلے سے محفوظ کرتا ہے: `/`، `index.html`، `help.html`، `vid.html`، `jquery.min.js`، `localforage.js`، `fatawa.js`، `fatawa_eng.js`، `eng_ur_db.js`، `icon.png`، `manifest.webmanifest`۔ حکمتِ عملی:
- صرف اسی origin کی `GET` درخواستیں سنبھالی جاتی ہیں۔
- `.am` اور `.pdf` جان بوجھ کر چھوڑ دی جاتی ہیں (بڑی / صارف کی فراہم کردہ)۔
- ایپ شیل (نیویگیشن، `.html`، `.js`، `.webmanifest`، `/`) **پہلے نیٹ ورک** پھر `{ ignoreSearch: true }` کیش؛ کامیابی پر کیش تازہ۔
- باقی اسی origin کے اثاثے **پہلے کیش** پھر نیٹ ورک، رن ٹائم کیشنگ کے ساتھ۔
- فعال ہونے پر پرانے کیش حذف؛ `skipWaiting` + `clients.claim` سے اپ ڈیٹ فوراً؛ `controllerchange` پر صفحہ ایک بار ری لوڈ۔
- رجسٹریشن صرف `https:`، `localhost` یا `127.0.0.1` پر اور `sw.js?v=13` کے ساتھ۔

`localforage` پوری 61.8 MB دو لسانی متن `QuranData` کلید میں (Blob کے طور پر، ناکامی پر خام متن) محفوظ کرتا ہے؛ `localStorage.maktabatullah_db = "4"` بہترین کوشش کے بعد لگایا جاتا ہے۔ اگلی بار ایپ پہلے localForage پڑھتی ہے اور صرف کیش غائب/ناقابلِ تصدیق ہونے پر `data.AM` ڈاؤن لوڈ کرتی ہے — سیٹنگز کے جھنڈے کی سیو_op ناکام ہو تو بھی دوبارہ ڈاؤن لوڈ کا چکر نہیں لگے گا۔ کیش کی ناکامی console میں اور ٹوسٹ پر دکھائی دیتی ہے۔ پہلی لوڈنگ اوورلے فیصد اور MB (لوڈ شدہ / کل) دکھاتا ہے، **دوبارہ کوشش** اور **data.AM فائل منتخب کریں** کے متبادل کے ساتھ۔ سیٹنگز سے لوکل `.AM` فائل بھی لوڈ ہو سکتی ہے۔

### 4.19 Feedback & Safety Nets | اطلاعات اور حفاظتی انتظامات

**English.** Toasts confirm bookmark/note/path/backup actions for 2.4 s. A red error banner reports invalid regex, load failure or bad backup JSON. An info banner style exists for PDF notices. The first-load overlay blocks interaction until data is ready and provides retry/file fallbacks. Destructive actions (clear bookmarks, reload database) ask for confirmation. All user text is HTML-escaped before rendering, and highlighting is done with escaped segments.

**اردو۔** ٹوسٹ بک مارک/نوٹ/راستہ/بیک اپ کے عمل کی 2.4 سیکنڈ تک تصدیق کرتے ہیں۔ سرخ ایرر بینر غلط ریجیکس، لوڈ ناکامی یا خراب بیک اپ JSON بتاتا ہے۔ PDF اطلاع کے لیے معلوماتی بینر اسٹائل موجود ہے۔ پہلی لوڈنگ اوورلے ڈیٹا تیار ہونے تک روکتا ہے اور دوبارہ کوشش/فائل کا متبادل دیتا ہے۔ تباہ کن عمل (بک مارکس صاف، ڈیٹابیس دوبارہ لوڈ) تصدیق مانگتے ہیں۔ تمام صارف متن رینڈر سے پہلے HTML-escape ہوتا ہے اور ہائی لائٹنگ بھی محفوظ حصوں سے ہوتی ہے۔

### 4.20 Fiqh Glossary, Synonym Explorer & Zakat Calculator | فقہی لغت، مترادفات اور حسابِ زکوۃ

**English.** **لغت و اوزان** (`Alt+T`) opens a research companion with tabs:
- **اردو مترادفات:** searchable directory of all 334 Urdu fiqhi synonym groups (including linked multi-synonym chains); click any term to run a search immediately.
- **انگریزی مترادفات:** searchable directory of all English fiqh synonym groups from `eng_synonyms.js`; click any term to turn English synonyms on and search immediately.
- **انگریزی تا اردو لغت:** searchable directory of `FATAWA_ENG_MAP` Islamic phrases, the ~9,900-pair `eng_ur_db.js` dictionary and curated Roman Urdu entries with one-click search.
- **شرعی اوزان و زکوۃ حساب:** live 2.5% Zakat calculator across gold, silver, cash, trade goods and deductible debts with Nisab comparison, plus a reference table of Hanafi Shar'i measures (gold/silver Nisab, Qasr distance ~77.24 km, Sadaqah al-Fitr, Mahr Fatimi).

**اردو۔** **لغت و اوزان** (`Alt+T`) تحقیقی مددگار کو ٹیبز کے ساتھ کھولتا ہے:
- **اردو مترادفات:** تمام 334 فقہی مترادف گروپس (بشمول جڑے ہوئے کثیر المترادف سلسلے) کی تلاش کے قابل فہرست؛ کسی بھی لفظ پر کلک کر کے فوراً تلاش چلائیں۔
- **انگریزی مترادفات:** `eng_synonyms.js` کے تمام انگریزی فقہی مترادف گروپس کی تلاش کے قابل فہرست؛ کسی لفظ پر کلک کر کے انگریزی مترادفات آن کریں اور فوراً تلاش چلائیں۔
- **انگریزی تا اردو لغت:** اسلامی انگریزی اصطلاحات اور تقریباً 10 ہزار الفاظ کی لغت میں تلاش اور فوری سرچ۔
- **شرعی اوزان و زکوۃ حساب:** سونا، چاندی، نقدی، مالِ تجارت اور قرض منہا کر کے خودکار 2.5% زکوۃ و نصاب کا حساب، اور مستند فقہی اوزان و مسافتِ قصر کی جدول۔

### 4.21 Additional Modules & Recent Additions | اضافی ماڈیولز اور نئی سہولیات

**English.** The current build also includes these modules and conveniences, added after the original release:
- **Maktaba Jibreel Q&A & Unicode books (سوال و جواب):** a remote Q&A index (`kind: "qa"`) and Unicode book texts are fetched from the sister repository (jsDelivr / GitHub raw / LFS / local sibling), cached in a dedicated IndexedDB store (`MaktabatullahMjb`), and merged into the corpus. Each book record carries a `kind` (`am` or `qa`), and a Q&A reader modal (`state.qaModalState`) lets you read a full question/answer with page navigation. The dataset is togglable via `maktab_qa_enabled` (`"0"` = off) and counted in the Settings info box.
- **Google Drive rendered page images:** when `maktab_drive_images` is not `"0"`, `drive_pages_map.js` supplies pre-rendered page JPEGs so a book page can be viewed as an image instead of a PDF. The viewer falls back to the PDF when an image is missing.
- **Voice search:** a microphone button starts speech recognition (where supported) and fills the search box with the recognised Urdu/English text.
- **Urdu virtual keyboard:** an on-screen Urdu keyboard for devices without an Urdu layout.
- **Last-read resume:** the last opened ruling is saved in `maktab_last_read_v1` and can be reopened quickly.
- **PWA shortcuts:** `?tab=books|bookmarks|tools` opens the app directly on that tab (used by the manifest shortcuts).
- **Mobile gestures & back button:** swipe/back-button handling for bottom sheets and dialogs on phones.
- **Network status pill:** shows online/offline state.
- **PWA install prompt:** an in-app button to trigger `beforeinstallprompt`.
- **Relevance ranking, result cache & typo suggestions:** results are ranked, repeated queries are served from `state.searchCache`, and "did you mean" suggestions are generated for typos.
- **Non-blocking indexing:** corpus indexing yields to the main thread in chunks of 35,000 so the UI stays responsive.
- **Fullscreen tools modal & app fullscreen toggle:** the Fiqh tools open in a fullscreen modal and the whole app can be toggled fullscreen.
- **PDF viewer zoom controls:** zoom in/out buttons in addition to page navigation.
- **Automatic RTL/LTR input switching:** `syncInputDirection` flips the search box direction based on the typed script.
- **Additional Fiqh calculators (in `لغت و اوزان`):** Ushr (عشر) calculator, Fitrana/Fidya (فطرانہ/فدیہ) calculator, Shar'i weights converter (وزن تبدیلی), Hijri ↔ Gregorian converter, Hawl (haul) calculator, and an Inheritance/Mirath (میراث) calculator with exclusion (حجب) and awl/radd handling — alongside the existing Zakat calculator.
- **Mobile-first topbar UI:** compact topbar layout tuned for phones, with the bottom tab bar and bottom-sheet dialogs.

**اردو۔** موجودہ بلڈ میں اصل ریلیز کے بعد یہ ماڈیولز اور سہولیات بھی شامل ہیں:
- **مکتبہ جبریل سوال و جواب اور یونیکوڈ کتب:** سوال و جواب کا ریموٹ اشاریہ (`kind: "qa"`) اور یونیکوڈ کتب کا متن بہن ریپوزٹری (jsDelivr / GitHub raw / LFS / لوکل) سے حاصل ہوتا ہے، علیحدہ IndexedDB اسٹور (`MaktabatullahMjb`) میں کیش ہوتا ہے، اور مجموعے میں ضم ہوتا ہے۔ ہر کتاب ریکارڈ کا `kind` (`am` یا `qa`) ہوتا ہے، اور Q&A ریڈر موڈل (`state.qaModalState`) پورا سوال/جواب صفحہ وار پڑھنے دیتا ہے۔ ڈیٹا سیٹ `maktab_qa_enabled` (`"0"` = بند) سے ٹوگل ہوتا ہے اور سیٹنگز کی معلوماتی باکس میں گنی جاتی ہے۔
- **گوگل ڈرائیو پر رینڈر شدہ صفحہ تصاویر:** جب `maktab_drive_images` `"0"` نہ ہو، `drive_pages_map.js` پہلے سے رینڈر شدہ صفحہ JPEG فراہم کرتا ہے تاکہ کتاب کا صفحہ PDF کی بجائے تصویر کی طرح دیکھا جا سکے۔ تصویر نہ ملنے پر ویور PDF پر واپس آ جاتا ہے۔
- **وائس سرچ:** مائیکروفون بٹن بول کر تلاش کرتا ہے (جہاں سپورٹ ہو) اور تلاش باکس میں تسلیم شدہ متن بھرتا ہے۔
- **اردو ورچوئل کی بورڈ:** بغیر اردو کی بورڈ والے آلات کے لیے اسکرین پر اردو کی بورڈ۔
- **آخری مطالعہ (Last-read resume):** آخری کھلا ہوا مسئلہ `maktab_last_read_v1` میں محفوظ اور جلد دوبارہ کھولا جا سکتا ہے۔
- **PWA شارٹ کٹس:** `?tab=books|bookmarks|tools` ایپ کو براہِ راست اس ٹیب پر کھولتا ہے (manifest شارٹ کٹس استعمال کرتے ہیں)۔
- **موبائل جیسچرز اور بیک بٹن:** فون پر بٹم شیٹس اور موڈلز کے لیے سوائپ/بیک بٹن ہینڈلنگ۔
- **نیٹ ورک اسٹیٹس پل:** آن لائن/آف لائن حالت دکھاتا ہے۔
- **PWA انسٹال پرامپٹ:** ایپ کے اندر بٹن جو `beforeinstallprompt` چلاتا ہے۔
- **ریلیوینس رینکنگ، ریزلت کیش اور ٹائپو تجاویز:** نتائج رینک ہوتے ہیں، دہرائی گئی تلاش `state.searchCache` سے ملتی ہے، اور املا کی غلطیوں پر "کیا آپ یہ چاہتے تھے؟" تجاویز بنائی جاتی ہیں۔
- **ناں-بلاکنگ اشاریہ سازی:** 35,000 کے بچوں میں یادداشت کو مرکزی تھریڈ کو جگہ دینے کے لیے چھوڑا جاتا ہے تاکہ UI جواب دیتا رہے۔
- **فل اسکرین ٹولز موڈل اور ایپ فل اسکرین ٹوگل:** فقہی ٹولز فل اسکرین موڈل میں کھلتے ہیں اور پوری ایپ فل اسکرین ٹوگل ہو سکتی ہے۔
- **PDF ویور زوم کنٹرولز:** صفحہ نیویگیشن کے علاوہ زوم ان/آؤٹ بٹن۔
- **خودکار RTL/LTR ان پٹ سوئچنگ:** `syncInputDirection` ٹائپ شدہ رسم الخط کے مطابق سرچ باکس کی سمت بدل دیتا ہے۔
- **اضافی فقہی کیلکولیٹرز (`لغت و اوزان` میں):** عشر (Ushr) کیلکولیٹر، فطرانہ/فدیہ کیلکولیٹر، شرعی وزن تبدیلی، ہجری ↔ گریگورین تبدیلی، حَول (Hawl) کیلکولیٹر، اور حجب اور عَول/رد کے ساتھ میراث (Mirath) کیلکولیٹر — موجودہ زکوۃ کیلکولیٹر کے علاوہ۔
- **موبائل-فرسٹ ٹاپ بار UI:** فون کے لیے ٹیونڈ کمپیکٹ ٹاپ بار، بٹم ٹیب بار اور بٹم-شیٹ موڈلز کے ساتھ۔

---

<a id="sec-5"></a>

## 5. Search Reference | تلاش کی مکمل رہنمائی

### 5.1 How a query is compiled | سوال کیسے بنتا ہے

**English.**
1. The raw input is trimmed, `&amp;` is decoded, and `!` (outside exact mode) switches English-direct mode on and synonyms off.
2. In exact mode the whole query becomes one escaped literal pattern and is searched as-is.
3. Otherwise, when English-direct is off, English and Roman-Urdu phrases are replaced using the longest phrase map first, single words are looked up in the ~9,900-term map (with English inflections, Roman Urdu spellings and typo correction), stopwords are dropped if any content word was translated, and leftover Latin letters are removed. If nothing translatable remains, the search ends with zero results.
4. Clauses are split on `&` or `|` at parenthesis depth 0. Each clause is split on spaces into tokens. Each token is compiled:
   - `ٓ` → `.?` between every letter;
   - synonym alternatives are added only when the token has no other operator and synonyms are enabled;
   - trailing `٪`/`%` adds whole-word lookarounds;
   - `٭` → `^`; `x:y` → `[xy]`; digit `۔` digit → `.{n,m}`; `۔` → `.{0,}?`; `،` → `.+?`; `'` → `.?`; `ْ`/`؎` → `.`; `؟` → `.{0,2}`; `"` → `.{0,}?`; `؛` makes the preceding token optional; then letter normalization is applied.
   - `/` splits a token into alternatives.
5. With **any order** on, every token becomes an independent required regex. With it off, tokens are joined with `.*` in typed order. A record matches if any clause matches (OR); within a clause all token regexes must match (AND).
6. In English-direct mode the PDF file name is appended to the searchable text, so `!QAMOOS` finds the Qamoos PDF.
7. Matching is case-insensitive. The matched clause's highlight regexes are stored for rendering.

**اردو۔**
1. خام سوال تراشا جاتا ہے، `&amp;` ڈی کوڈ ہوتا ہے، اور `!` (حرف بہ حرف کے علاوہ) انگریزی ڈائریکٹ موڈ آن اور مترادفات بند کر دیتا ہے۔
2. حرف بہ حرف موڈ میں پورا سوال ایک escaped لٹرل پیٹرن بن کر ویسا ہی تلاش ہوتا ہے۔
3. ورنہ، انگریزی ڈائریکٹ بند ہو تو پہلے انگریزی/رومن اردو فقروں کا سب سے لمبا نقشہ، پھر تقریباً 9,900 اصطلاحات کا نقشہ (انگریزی صرفی شکلوں، رومن اردو ہجوں اور املا کی اصلاح کے ساتھ)، پھر stopwords (اگر کوئی بامعنی لفظ ترجمہ ہوا ہو) ہٹائے جاتے ہیں، اور بچے لاطینی حروف صاف ہوتے ہیں۔ کچھ ترجمہ نہ ہو تو تلاش صفر نتائج پر ختم ہوتی ہے۔
4. جملے `&` یا `|` پر، قوسین کی گہرائی 0 پر تقسیم ہوتے ہیں۔ ہر جملہ خالی جگہوں پر ٹوکن میں بٹتا ہے۔ ہر ٹوکن کمپائل ہوتا ہے:
   - `ٓ` → ہر حرف کے درمیان `.?`؛
   - مترادف متبادل صرف اسی صورت جب ٹوکن میں کوئی اور علامت نہ ہو اور مترادفات آن ہوں؛
   - آخر میں `٪`/`%` مکمل لفظ کی قید؛
   - `٭` → `^`؛ `x:y` → `[xy]`؛ ہندسہ `۔` ہندسہ → `.{n,m}`؛ `۔` → `.{0,}?`؛ `،` → `.+?`؛ `'` → `.?`؛ `ْ`/`؎` → `.`؛ `؟` → `.{0,2}`؛ `"` → `.{0,}?`؛ `؛` پچھلے ٹوکن کو اختیاری کرتا ہے؛ پھر حروف کی یکسانی۔
   - `/` ٹوکن کو متبادل میں تقسیم کرتا ہے۔
5. **ترتیب نظرانداز** آن ہو تو ہر ٹوکن الگ لازمی ریجیکس؛ بند ہو تو ٹوکن `.*` سے لکھی ترتیب میں جڑتے ہیں۔ ریکارڈ تب ملتا ہے جب کوئی جملہ ملے (OR)؛ جملے کے اندر سب ٹوکن لازم (AND)۔
6. انگریزی ڈائریکٹ موڈ میں PDF فائل نام بھی تلاش کے متن میں شامل ہوتا ہے، اس لیے `!QAMOOS` قاموس PDF ڈھونڈتا ہے۔
7. موازنہ case-insensitive ہے۔ ملے جملے کے ہائی لائٹ پیٹرن رینڈرنگ کے لیے محفوظ ہوتے ہیں۔

### 5.2 Synonym expansion | مترادفات

**English.** `fatawa.js` defines **341** `inp.rp("…")` groups (**334** unique after de-duplication; **793** linked terms). Each group is a `-`-separated list of genuine equivalent words/variants, e.g. `نماز-نمازیں-صلوۃ-صلاۃ`, `روزہ-روزے-صوم-صیام-امساک`, `زکات-زکوۃ-زکاۃ`, `جنت-بہشت-فردوس-خلد`. On startup the app captures these groups and builds a union-find synonym graph, so overlapping groups are joined transitively (for example `نکاح` links `رشتہ-نکاح-شادی-زوجیت-ازدواج`) without infinite loops. A normalized token is matched directly, through Urdu inflection suffixes/prefixes and Arabic article prefixes, or via its stem; all linked alternatives are compiled into one deduplicated regex alternation with safe whole-word guards. Synonyms are disabled automatically in English-direct mode and ignored in exact mode.

**English synonyms (`eng_synonyms.js`).** A separate toggle **انگریزی مترادفات** (`#engsyn`, `options.engSynonyms`) loads `window.ENGLISH_SYNONYMS`, an array of `/`-separated English fiqh synonym groups (**463 corpus-audited groups / 2,944 terms**, e.g. `prayer/prayers/praying/pray/salah/salat/namaz`, `wudu/ablution`, `divorce/talaq`, `sajdah sahw`, `mahr dower`). At startup `buildEnglishSynonymIndex()` builds a transitive graph. Query Latin tokens are looked up directly or via inflection forms (plurals, `ing`, `ed`, `er`, `ly`, etc.); adjacent Latin tokens are merged into 2–3 word phrases when they form a known multi-word term (e.g. `prayer times`, `blood money`, `ritual bath`) — the phrase-expanded clause is emitted alongside the original token clause as an OR fallback, so expansion never reduces recall. Expansion emits a case-insensitive, `\b` whole-word alternation regex with plural/verb forms, and is applied both to raw bilingual targets (`rec.raw + rec.rawEn`) and normalized targets (`rec.norm`). It works with bilingual mode and with English-direct mode independently of `#dpsrch`/`#engsrch`; negated tokens, exact mode, and translated Urdu alternative clauses disable it. English synonym literals also feed scoring and search-alternative suggestions.

**اردو۔** `fatawa.js` میں **341** گروپ `inp.rp("…")` کی صورت میں ہیں (دہرائے گئے گروپ ہٹانے کے بعد **334** منفرد، کل **793** جڑے الفاظ)۔ ہر گروپ حقیقی ہم معنی الفاظ/شکلوں کی `-` سے الگ فہرست ہے، مثلاً `نماز-نمازیں-صلوۃ-صلاۃ`، `روزہ-روزے-صوم-صیام-امساک`، `زکات-زکوۃ-زکاۃ`، `جنت-بہشت-فردوس-خلد`۔ شروع پر ایپ یہ گروپ جمع کر کے union-find مترادف گراف بناتی ہے، اس لیے ملتے جلتے گروپ آپس میں جڑ جاتے ہیں (مثلاً `نکاح` سے `رشتہ-نکاح-شادی-زوجیت-ازدواج`) اور کوئی لوپ نہیں بنتا۔ ٹوکن براہِ راست، اردو صرفی لاحقوں/سابقوں اور عربی حرفِ تعریف کے ذریعے، یا اس کی جڑ کے ذریعے ملتا ہے؛ تمام جڑے متبادل ایک محفوظ، غیر مکرر ریجیکس میں بدل جاتے ہیں۔ انگریزی ڈائریکٹ موڈ میں مترادفات خود بند اور حرف بہ حرف میں نظرانداز ہوتے ہیں۔

**انگریزی مترادفات (`eng_synonyms.js`).** الگ ٹوگل **انگریزی مترادفات** (`#engsyn`، `options.engSynonyms`) فائل `window.ENGLISH_SYNONYMS` پڑھتا ہے جس میں `/` سے الگ **463 منفرد انگریزی فقہی مترادف گروپ / 2,944 الفاظ** ہیں (اصلی ڈیٹا سے منتخب؛ مثلاً `prayer/prayers/praying/pray/salah/salat/namaz`، `wudu/ablution`، `divorce/talaq`)۔ `buildEnglishSynonymIndex()` شروع میں transitive گراف بناتا ہے۔ انگریزی ٹوکن براہِ راست یا صرفی شکلوں سے ملتا ہے؛ ملحقہ انگریزی الفاظ 2–3 لفظوں کے معروف فقہی فقرے بن کر متحد ہو جاتے ہیں (مثلاً `prayer times`، `blood money`، `ritual bath`) اور فقرے والا کلوز اصل الفاظ کے کلوز کے ساتھ OR فال بیک کے طور پر بھی رہتا ہے تاکہ نتائج کم نہ ہوں۔ پھر case-insensitive، `\b` مکمل لفظ والا متبادل ریجیکس بنا کر خام دو لسانی متن (`rec.raw + rec.rawEn`) اور نارملائزڈ متن (`rec.norm`) دونوں پر لگایا جاتا ہے۔ یہ اردو/انگریزی سرچ دونوں کے ساتھ آزادانہ چلتا ہے؛ خارج شدہ الفاظ، حرف بہ حرف موڈ اور ترجمہ شدہ اردو متبادل میں بند رہتا ہے۔

### 5.3 English → Urdu translation | انگریزی سے اردو

**English.** Two sources feed the translator: `fatawa_eng.js` (`window.FATAWA_ENG_MAP`, phrase-level Islamic terms such as `how to pray`, `sajdah sahw`, `islamic banking`, `organ donation`), `eng_ur_db.js` (a global `a` string of ~9,900 `english-urdu` pairs, including multi-word keys and alternative senses separated by `/`), and a curated **Roman Urdu map** (for example `namaz`, `wudu`, `wdu`, `fajar`, `treqa`, `ki`, `ka`). Greedy longest-phrase matching runs first; single words are looked up with English inflection forms (`prayers` → `prayer`, `fasting` → `fast`) and fuzzy typo correction (`qurbanii` → `qurbani`, `namz` → `namaz`). Common English stopwords are dropped, untranslated Latin text is removed, and the Urdu result is joined. With English-direct on, no translation occurs and the query searches English text and PDF names.

When a search returns few (≤ 8) or zero results, a verified **alternatives engine** offers up to four actionable suggestions: typo corrections, English/Roman-Urdu corrections, Urdu translations, synonym fixes, broadened single-word searches and toggle changes. Each candidate is re-counted against the local corpus and only shown if it returns more matches; a bounded history prevents loops.

**اردو۔** ترجمہ تین ماخذوں سے: `fatawa_eng.js` (`window.FATAWA_ENG_MAP`، فقری سطح کی اسلامی اصطلاحات جیسے `how to pray`، `sajdah sahw`، `islamic banking`، `organ donation`) اور `eng_ur_db.js` (عالمی `a` متن میں تقریباً 9,900 `english-urdu` جوڑے، کئی الفاظ والی کلیدیں اور `/` سے الگ معانی سمیت)، اور منتخب **رومن اردو نقشہ** (مثلاً `namaz`، `wudu`، `wdu`، `fajar`، `treqa`، `ki`، `ka`)۔ پہلے سب سے لمبے فقرے کا مماثل بدلا جاتا ہے؛ اکیلے الفاظ انگریزی صرفی شکلوں (`prayers` → `prayer`، `fasting` → `fast`) اور معمولی املا کی اصلاح (`qurbanii` → `qurbani`، `namz` → `namaz`) کے ساتھ تلاش ہوتے ہیں۔ عام انگریزی stopwords ہٹائے جاتے ہیں، نہ ترجمہ شدہ لاطینی متن صاف ہوتا ہے اور اردو نتیجہ جوڑا جاتا ہے۔ انگریزی ڈائریکٹ آن ہو تو ترجمہ نہیں ہوتا اور سوال انگریزی متن/PDF نام میں تلاش کرتا ہے۔

جب نتائج کم (8 یا اس سے کم) یا صفر ہوں تو **متبادل تجاویز انجن** چار تک قابلِ عمل تجاویز دیتا ہے: املا کی اصلاح، انگریزی/رومن اردو الفاظ کی درستی، اردو ترجمہ، مترادف لفظ، ایک لفظ ہٹا کر وسیع تلاش، یا ٹوگل تبدیلی۔ ہر تجویز مقامی ڈیٹا پر دوبارہ گنی جاتی ہے اور صرف اس صورت دکھائی جاتی ہے جب اس سے زیادہ نتائج ملیں؛ محدود تاریخ لوپ سے روکتی ہے۔

### 5.4 Diacritics & letter normalization | اعراب اور حروف کی یکسانی

**English.** The diacritics regex covers Arabic/Urdu marks `\u0610-\u061A`, `\u064B-\u065F`, `\u0670`, `\u06D6-\u06ED`. Normalization maps `ؤ→و`, `ك→ک`, `آ/أ/إ/ٱ→ا`, `ى/ي/ئ→ی`, and `ہ/ھ/ة/ۃ/ه→ہ`. Records are always indexed with diacritics stripped and letters normalized; the query is normalized when **اعراب نظرانداز** is checked. Highlighting builds an index map from normalized characters back to the original raw text so marks always land on the correct letters, even after diacritics are removed.

**اردو۔** اعراب کا ریجیکس `\u0610-\u061A`، `\u064B-\u065F`، `\u0670`، `\u06D6-\u06ED` تک ہے۔ یکسانی: `ؤ→و`، `ك→ک`، `آ/أ/إ/ٱ→ا`، `ى/ي/ئ→ی`، `ہ/ھ/ة/ۃ/ه→ہ`۔ ریکارڈز ہمیشہ اعراب ہٹا کر اور حروف یکساں کر کے اشاریہ ہوتے ہیں؛ سوال تب نارمل ہوتا ہے جب **اعراب نظرانداز** چیک ہو۔ ہائی لائٹنگ نارمل حروف سے اصل متن تک نقشہ بناتی ہے تاکہ نشان درست حرف پر لگے، اعراب ہٹنے کے بعد بھی۔

### 5.5 Matching, highlighting & limits | موازنہ، ہائی لائٹ اور حدیں

**English.** Each record is tested against the compiled clause list. The matching clause supplies highlight regexes; the secondary filter adds its own. Overlapping highlight ranges are merged (filter wins when it overlaps), and matches inside Urdu word characters are expanded to the whole word for readability. At most 60 matches per regex are collected per record to protect performance. Rendering is capped at 50 rows per batch; the whole result set stays in memory for sorting/filtering/export. One accent detail: the highlight expands to the full Urdu word, so a short query may appear to mark a larger word — this is intentional context highlighting.

**اردو۔** ہر ریکارڈ کمپائل شدہ جملوں کے خلاف جانچا جاتا ہے۔ ملنے والا جملہ ہائی لائٹ ریجیکس دیتا ہے؛ دوبارہ فلٹر اپنے شامل کرتا ہے۔ اوورلیپ ہائی لائٹ حصے مل جاتے ہیں (فلٹر والا جیتتا ہے)، اور اردو حرفِ لفظ کے اندر ملا حصہ پوری لفظ تک بڑھا دیا جاتا ہے تاکہ پڑھنا آسان ہو۔ کارکردگی کے لیے فی ریکارڈ فی ریجیکس زیادہ سے زیادہ 60 ملے حصے جمع ہوتے ہیں۔ رینڈرنگ فی بچہ 50 سطریں؛ پورا نتیجہ ترتیب/فلٹر/ایکسپورٹ کے لیے یادداشت میں رہتا ہے۔ ایک باریک بات: ہائی لائٹ پورے اردو لفظ تک پھیلتا ہے، اس لیے چھوٹا سوال بڑا لفظ نمایاں کرتا دکھ سکتا ہے — یہ جان بوجھ کر سیاق کے لیے ہے۔

---

<a id="sec-6"></a>

## 6. Operator Table | علامات کی جدول

| علامت | مطلب | Meaning | Regex | مثال | نتیجہ |
|---|---|---|---|---|---|
| `۔` | صفر یا زیادہ حروف | zero or more characters | `.{0,}?` | `فر۔ض` | فرض، فریضہ، فرائض، مفروضہ |
| `،` | کم از کم ایک حرف | one or more characters | `.+?` | `فر،ض` | فریضہ، فرائض (نہ کہ صرف فرض) |
| `'` | ایک حرف یا کوئی نہیں | optional single character | `.?` | `انک'ر` | انکار، انکیر، انکر |
| `؎` یا `ْ` | بالکل ایک حرف | exactly one character | `.` | `زک؎ۃ` | زکوۃ، زکاۃ |
| `؟` | صفر تا دو حروف | zero to two characters | `.{0,2}` | `مس۔؟لہ` | معمولی املائی فرق |
| `؛` | پچھلا لفظ اختیاری | previous token optional | `(?:x){0,1}` | `نماز فجر؛ وقت` | "نماز فجر وقت" اور "نماز وقت" |
| `ٓ` | ہر حرف کے درمیان ایک اختیاری حرف | optional char between letters | `.?` | `انکرٓ` | `ا.?ن.?ک.?ر` |
| `/` | الفاظ کے درمیان "یا" | OR between words | alternation | `موبائل/فون نماز` | موبائل نماز یا فون نماز |
| `&` (یا پائپ) | جملوں کے درمیان "یا" | OR between clauses | clause split | `نماز فضیلت&نماز فضائل` | دونوں صورتیں |
| `٪` یا `%` | مکمل لفظ | whole word only | lookarounds | `حق٪` | صرف مکمل "حق" |
| `٭` | عبارت کی ابتدا | start of text | `^` | `٭زکوۃ` | "زکوۃ" سے شروع ہونے والے عنوانات |
| `x:y` | دو حروف میں سے کوئی ایک | either character | `[xy]` | `زک:اوۃ` | زکوۃ / زکاوۃ |
| `1۔3` | 1 تا 3 حروف کا فاصلہ | distance 1–3 | `.{1,3}` | `س1۔3ر` | 1 تا 3 حروف کے فاصلے والے |
| `!` | انگریزی/PDF نام تلاش | English/PDF-name shortcut | mode switch | `!QAMOOS` | انگریزی ڈائریکٹ تلاش |
| `()` | گروپنگ | grouping | group | `(نماز/روزہ) وقت` | گروپ والی شرط |
| `"` | صفر یا زیادہ حروف (بغیر لالچ) یا متصل جملہ | exact sequential phrase (`"..."`) or lazy wildcard | `\s+` / `.{0,}?` | `"نماز فجر"` | بالکل متصل "نماز فجر" |
| `-` | لفظ خارج کریں (NOT) | exclude term / group | negative clause | `نماز -جمعہ` | نماز کے مسائل بغیر جمعہ |

> ℹ️ `&` اور `|` دونوں جملے الگ کرتے ہیں اور دونوں کا مطلب OR ہے (کوڈ دونوں کو ایک جیسا سنبھالتا ہے)۔ `؛` صرف پچھلے ٹوکن کو اختیاری کرتا ہے۔ حرف بہ حرف موڈ میں اوپر کی تمام علامات بند اور متن ویسا ہی تلاش ہوتا ہے۔

---

<a id="sec-7"></a>

## 7. Step-by-Step Workflows | مرحلہ وار طریقے

### 7.1 First run | پہلی بار چلانا

1. Put `index.html`, `data.AM`, the JS/CSS assets and `icon.png` in one folder. Put your PDFs in a sibling `PDF` folder (default path `../PDF/`) or prepare to attach a local folder.
2. Open the app through a local web server or the hosted GitHub Pages URL (recommended). Direct `file://` opening works for the UI, but the browser may block reading `data.AM`; then choose the file when prompted.
3. Wait for the loading overlay. On the first run it downloads 61.8 MB; percentage and MB progress are shown.
4. When the overlay closes, the header badge shows the corpus size, the placeholder becomes the search hint, and the home statistics appear.
5. Install it: in Chrome/Edge use the install icon in the address bar (or menu → "Install app"). On Android use "Add to Home screen".

### 7.2 A normal search | عام تلاش

1. Click the search box (or press `/` / `Ctrl+K`).
2. Type Urdu words, e.g. `نماز کس طرح`.
3. Leave **مترادفات**, **اعراب نظرانداز** and **ترتیب نظرانداز** on for the widest results.
4. Press **Enter** or click **تلاش**.
5. Read the count/time, then optionally:
   - refine with the **filter** box (green highlights),
   - change **sort**,
   - click a book name to limit to that book,
   - click **کھولیں** to read the PDF page.

### 7.3 Precise / root search | درست یا جڑ تلاش

1. Turn **ترتیب نظرانداز** off when words must be adjacent and in order.
2. Use `۔` for unknown letters: `فر۔ض`.
3. Use `٪` for whole words: `حق٪`.
4. Use `٭` to anchor to the start: `٭زکوۃ`.
5. Use `؛` to make a word optional: `نماز فجر؛ وقت`.
6. Use `!` for English/PDF names: `!QAMOOS`.

### 7.4 Search one book end-to-end | ایک کتاب میں مکمل تلاش

1. Press `Alt+L` or click **کتب**.
2. Search the book by Urdu title or PDF name.
3. Select it to load its TOC.
4. Search inside the TOC, or click **کھولیں** on a topic.
5. Click **صرف اس کتاب میں تلاش** to run the next query only inside that book.
6. Remove the limit with **ختم کریں ×** under the search card.

### 7.5 Read a PDF | PDF پڑھنا

1. Click **کھولیں** on a result (or a TOC row).
2. The viewer shows the book and page and loads `#page=N`.
3. If it does not load, check the notice: set the correct PDF base in Settings, attach the local folder, or use **نئے ٹیب میں** / the TOC.
4. Use **⛶ فل اسکرین** for reading, **فہرستِ کتاب** to jump to another topic, **× بند** to exit.

### 7.6 Save and annotate research | تحقیق محفوظ کرنا

1. Bookmark results with **☆ بک مارک**.
2. Open **بک مارکس** (`Alt+B`), find the item, type a note.
3. Use **ایکسپورٹ JSON** to hand the list to another device or keep an archival copy.
4. In Settings, use **بیک اپ ڈاؤن لوڈ (.json)** for bookmarks + notes + history + settings.
5. Restore with **بیک اپ بحال کریں (.json)** on the other device/browser.

### 7.7 Export and print | ایکسپورٹ اور پرنٹ

1. Run a search and optionally filter/sort it.
2. Choose an export format from the **ایکسپورٹ...** menu.
3. TXT/CSV/HTML download immediately; **پرنٹ / PDF** opens the print dialog. Choose "Save as PDF" for a PDF, or a printer for paper. The print layout hides app controls and keeps rows intact.

### 7.8 Work fully offline | مکمل آف لائن کام

1. Load the app once online (or via localhost) and let the data cache finish.
2. Install it as a PWA if you want an app icon.
3. Disconnect the internet and reopen it — the shell comes from the service worker, the corpus from localForage.
4. PDFs must be on the device (relative path or attached local folder). YouTube links will not play offline.

### 7.9 Use a different data file | دوسری ڈیٹا فائل

1. Settings → **کمپیوٹر سے .AM فائل لوڈ کریں**, or choose the file from the first-load error panel.
2. The new text is indexed and cached over the old cache.
3. **data.AM دوبارہ لوڈ کریں** forces a fresh download from the server.
4. **ایپ کیش صاف کر کے تازہ لوڈ کریں** removes all caches and service workers, then reloads — use it after deploying an update if an old version is stuck.

---

<a id="sec-8"></a>

## 8. Settings Reference | سیٹنگز کی رہنمائی

| Setting | Options / default | Effect | اثر |
|---|---|---|---|
| PDF base path | `../PDF/` | Prefix for all relative PDF links; saved in `maktab_pdf_base` | تمام نسبتاً PDF لنکس کا سابقہ |
| Local PDF folder | none | Maps local `.pdf` files by name for the session; no upload | سیشن کے لیے لوکل PDF فائلیں نام سے منسلک |
| Theme | light / sepia / dark (light) | Colors, meta theme-color; saved in `maktab_theme` | رنگ اور موبائل اسٹیٹس بار |
| Font size | 15–28 px (20) | Result text size; `maktab_font_size` | نتائج کے متن کا سائز |
| Font family | Jameel / Noto / Calibri / System (Jameel) | Result font stack; `maktab_font_family` (persisted across reloads and synced to `help.html`/`vid.html`) | نتائج اور ایپ کا فونٹ |
| Results per page | 25 / 50 / 100 / 200 (50) | Batch size for result rendering; `maktab_page_size` | فی صفحہ نتائج کی تعداد |
| Search toggles | 7 checkboxes | Persisted in `maktab_toggles_v1` | تلاش کے محفوظ شدہ آپشن |
| Reset preferences | button | Restores theme, typography, toggles, page size, PDF base | تمام ترتیبات ڈیفالٹ کریں |
| App cache | button | Deletes Cache API caches + unregisters SW, reloads | ایپ کیش صاف اور تازہ لوڈ |
| Reload database | button | Clears `db`, refetches `data.AM` with progress | ڈیٹا فائل دوبارہ حاصل |
| Custom `.AM` | file picker | Loads and indexes a local data file | لوکل ڈیٹا فائل لوڈ |
| Backup export | `.json` (`version: 3`) | Bookmarks, recently viewed, history, toggles, settings, version, date | بک مارکس، حالیہ مطالعہ، سرگزشت، سیٹنگز |
| Backup import | `.json` | Restores valid sections/settings (supports v2 & v3) | محفوظ شدہ معلومات واپس |

Browser storage keys (for support): `maktab_theme`, `maktab_font_size`, `maktab_font_family`, `maktab_toggles_v1`, `maktab_page_size`, `maktab_pdf_base`, `maktab_video_base`, `maktab_drive_images`, `maktab_qa_enabled`, `maktab_bookmarks_v2`, `maktab_custom_bm_cats`, `maktab_recent_v1`, `maktab_history_v2`, `maktab_last_read_v1`, `maktab_z_gold_rate`, `maktab_z_silver_rate`, `maktab_z_unit`, `maktab_z_method`, `maktab_z_nisab_std`, legacy `searchT`, `db`, and localForage keys `QuranData` and `MaktabatullahMjb` (store `mjb_cache`).

---

<a id="sec-9"></a>

## 9. Keyboard Shortcuts | کی بورڈ شارٹ کٹس

| Shortcut | Action | عمل |
|---|---|---|
| `/` or `Ctrl + K` | Focus and select the search box | سرچ باکس پر فوکس اور انتخاب |
| `Enter` (in search) | Run search + save to history | تلاش چلانا اور سرگزشت میں محفوظ |
| `Alt + F` | Focus the results filter | نتائج کا فلٹر |
| `Alt + L` | Open the books directory | کتب ڈائریکٹری |
| `Alt + B` | Open bookmarks, notes & recently viewed | بک مارکس و حالیہ مطالعہ |
| `Alt + T` | Open Fiqh Glossary, Synonyms & Zakat Calculator | فقہی لغت و شرعی اوزان |
| `Esc` | Close all open dialogs / suggestions | تمام کھلے خانے بند |
| `Ctrl + P` | Browser print / Save as PDF | پرنٹ یا PDF محفوظ |

On mobile, use the bottom tabs instead.

---

<a id="sec-10"></a>

## 10. Files & Architecture | فائلیں اور ساخت

```
fatawa-and-fiqh/
├── index.html              # Entire app: UI, styles, search engine, modals (single file)
├── help.html               # Standalone Urdu operator & shortcut guide
├── vid.html                # Video player for video/YouTube index entries
├── sw.js                   # Service worker (versioned cache, maktabatullah-vX.Y.Z)
├── manifest.webmanifest    # PWA manifest
├── icon.png                # App icon (224×222 declared)
├── data.AM                 # 61.8 MB bilingual UR | EN topic index (221,900 records, 620 books)
├── eng_ur_db.js            # ~9,900 English→Urdu term pairs (global `a`)
├── fatawa_eng.js           # window.FATAWA_ENG_MAP phrase dictionary
├── eng_synonyms.js         # window.ENGLISH_SYNONYMS: 463 English fiqh synonym groups (2,944 terms, corpus-audited)
├── fatawa.js               # 334 unique synonym groups / 341 definitions (inp.rp format)
├── drive_pages_map.js      # Optional Google Drive rendered page-image IDs per book
├── youtubeFatwaVidoes.AM   # Raw source scrape: 32,703 YouTube fatwa videos & timestamped segments (one anchor per line)
├── youtube_fatwa_videos.js # Normalized video dataset loaded by the app (window.YOUTUBE_FATWA_VIDEOS)
├── build/scripts/build-youtube-dataset.js # Rebuilds youtube_fatwa_videos.js from the raw .AM file
├── metadata/               # Per-book rendered-page metadata (not read at runtime)
├── manifest.json           # Alternate PWA manifest (identical)
├── icon-192.png / icon-512.png  # Square PWA icons
├── jquery.min.js           # jQuery (loaded with the shell)
├── localforage.js          # IndexedDB/WebSQL/localStorage wrapper for the big cache
├── README.md               # This documentation (English + Urdu)
├── CLIENT-README.md        # Plain-Urdu client handbook
├── FEATURES.md             # Detailed feature report
├── .github/
│   └── workflows/
│       └── build-release.yml   # CI: builds Live APK + Offline APK + portable EXE, publishes releases
├── android/                    # Pure native Android WebView project (Gradle product flavors: bundled + live)
│   ├── app/src/main/java/com/maktabatullah/fatawa/MainActivity.java
│   ├── app/src/bundled/assets/web/   # Generated in CI: complete offline app inside the Offline APK
│   └── keystore/               # Generated in CI from KEYSTORE_BASE64 (never committed)
├── build/
│   ├── scripts/stage-web.js    # Copies/versions the runtime files into a clean staging dir
│   └── electron/               # Electron project (portable EXE), loopback static server
└── PDF/
    └── some.txt            # Placeholder; real PDFs are not distributed
```

**Packaging | پیکیجنگ:** `android/` is a clean, dependency-light native Android WebView project with two Gradle product flavors. The **bundled** flavor packages the exact web build (including `data.AM`) into the APK and serves it from a secure `https://appassets.androidplatform.net/assets/web/index.html` origin via `WebViewAssetLoader`, so cookies, IndexedDB, camera/microphone, geolocation and the app's own service worker behave like a normal HTTPS site with zero internet. The **live** flavor is a thin shell that opens `https://yasinullah.github.io/fatawa-and-fiqh/index.html` and lets the site's service worker provide offline/self-update behaviour. Both share the same MainActivity, immersive fullscreen, cookie, keyboard-inset and crash-screen code; only the start URL, label, assets and application id (`.live`) differ. `build/electron` wraps the same files in Electron, serves them from a loopback-only HTTP server (so `XMLHttpRequest`, the service worker and PDF iframes behave exactly like the website), and packages a single portable EXE. Neither build needs a backend, and both are produced only on GitHub Actions.

**Runtime flow | رن ٹائم بہاؤ**

1. `DOMContentLoaded` → apply theme/typography → load bookmarks & history → build dictionaries → bind events → load data.
2. Data path: `localStorage.db === "3"` → `localforage.getItem("QuranData")`; otherwise XHR `data.AM` with progress; on error offer retry/file.
3. `buildCorpusIndex` splits records, parses each line, indexes asynchronously in batches of 35,000 (or synchronously when a `?q=` search must run immediately), then finalizes the book index and counters.
4. Search → compile spec → scan corpus → store matches → sort/render/filter/export.
5. Q&A/Unicode dataset loads in the background and merges into the corpus (togglable).
6. Service worker serves the shell and static assets; `.AM`/`.pdf` always go to the network/filesystem.

---

<a id="sec-11"></a>

## 11. First Load, Cache & Offline | پہلی لوڈنگ، کیش اور آف لائن

**English.** The first visit downloads `data.AM` with `XMLHttpRequest`, using `overrideMimeType("text/plain; charset=utf-8")`, progress events and a 61,786,136-byte fallback total so the bar never goes backwards. The app caps the visible progress at 99% until parsing begins, then shows 100% and "ڈیٹابیس تیار ہو رہا ہے...". The raw text is written to localForage under `QuranData` and `localStorage.maktabatullah_db` is set to `"4"`. Subsequent loads read from localForage (much faster, no network, verified to contain ` | `), then build the in-memory index. If the database flag is missing/old (`"2"`/`"3"`), it refetches.

Clearing browser site data removes the corpus cache and requires a re-download; the Settings button does the same but also removes the service worker so a new deployment is picked up. Because the service worker uses network-first for HTML/JS, updates reach users when they are online; the page reloads once when the new worker takes control.

**اردو۔** پہلی بار `data.AM` `XMLHttpRequest` سے ڈاؤن لوڈ ہوتی ہے، `overrideMimeType("text/plain; charset=utf-8")`، progress ایونٹس اور 61,786,136 بائٹ کے متبادل کل کے ساتھ تاکہ بار پیچھے نہ جائے۔ ایپ 99% پر رکتی ہے جب تک پارسنگ شروع نہ ہو، پھر 100% اور "ڈیٹابیس تیار ہو رہا ہے..." دکھاتی ہے۔ خام متن localForage میں `QuranData` کے تحت اور `localStorage.maktabatullah_db` میں `"4"` محفوظ ہوتا ہے۔ اگلی بار localForage سے پڑھا جاتا ہے (تیز، بغیر نیٹ ورک، ` | ` کی تصدیق کے ساتھ)، پھر یادداشت میں اشاریہ بنتا ہے۔ جھنڈا نہ ہو یا پرانا (`"2"`/`"3"`) ہو تو دوبارہ حاصل ہوتا ہے۔

براؤزر کی سائٹ ڈیٹا صاف کرنے سے کیش ختم اور دوبارہ ڈاؤن لوڈ ضروری؛ سیٹنگز کا بٹن یہی کرتا ہے مگر سروس ورکر بھی ہٹا دیتا ہے تاکہ نیا ورژن آ جائے۔ سروس ورکر HTML/JS کے لیے پہلے نیٹ ورک استعمال کرتا ہے، اس لیے آن لائن ہونے پر اپ ڈیٹ مل جاتی ہے؛ نیا ورکر کنٹرول لینے پر صفحہ ایک بار ری لوڈ ہوتا ہے۔

---

<a id="sec-12"></a>

## 12. Running & Deployment | چلانا اور شائع کرنا

### 12.1 Local (recommended) | مقامی طور پر (تجویز کردہ)

```bash
# Python 3
python -m http.server 8080

# or Node.js
npx serve .
```

Then open `http://localhost:8080/`. A local server enables the service worker (localhost counts as a secure context), so offline/PWA behaviour can be tested. Opening `index.html` directly (`file://`) is supported by the app's fallback, but some browsers block local XHR — choose `data.AM` manually if asked.

### 12.2 GitHub Pages | گٹ ہب پیجز

1. Push the files to the repository (keep `index.html`, `data.AM`, JS, icon, manifest and `sw.js` together).
2. Repository → Settings → Pages → Deploy from branch → `main` / root.
3. Open the published HTTPS URL. HTTPS is required for service worker/PWA.
4. Add the `PDF` folder next to `index.html` on the host, or leave it out and let users attach a local folder (copyright-friendly).

### 12.3 Embedding / sharing a query | سوال شیئر کرنا

Any page can be linked with `index.html?q=YOUR_QUERY` (URL-encode Urdu). The app fills the search box and runs the query immediately after data is ready. `help.html` uses these links for every operator example, so you can copy that pattern for teaching material.

### 12.4 Updating an installed app | انسٹال شدہ ایپ اپ ڈیٹ

1. PWA / **Live APK** users get the new version automatically from GitHub Pages: the workflow rewrites `sw.js` with a new `maktabatullah-vX.Y.Z` cache name, the new worker calls `skipWaiting()` + `clients.claim()`, and old caches are deleted in `activate`. GitHub Pages caches assets for roughly 10 minutes — fully close and reopen the app once if the update is not visible yet.
2. **Offline APK** users install the newly built APK over the old one. The versionCode always increases and the permanent keystore is unchanged, so Android updates in place and keeps bookmarks/settings.
3. **Portable EXE** users replace the old file with the new one (optional `PDF` folder stays next to it).
4. If a stale version persists in a browser, use Settings → **ایپ کیش صاف کر کے تازہ لوڈ کریں**.
5. New data: replace `data.AM`; users can force a refresh with **data.AM دوبارہ لوڈ کریں**, or the app fetches it if the cache flag is cleared.

### 12.5 Prebuilt APKs / EXE (GitHub Actions) | تیار APK اور EXE

The repository ships a CI pipeline (`.github/workflows/build-release.yml`) that runs on **every push to `main`**:

1. **Version** — the next `vMAJOR.MINOR.PATCH` is computed from the latest Git tag (or supplied with `workflow_dispatch`). `versionCode` = workflow run number + a fixed offset, so every build is a valid Android upgrade. The release job writes the released version back into `version.json`, `build/electron/package.json` and `sw.js`.
2. **Android job** (Ubuntu, JDK 17, Gradle 8.7, compileSdk/targetSdk 34, minSdk 24) — stages the complete app into the **bundled** flavor, builds the **live** flavor from a thin shell, signs both with the permanent keystore (`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`), and verifies **each** APK with `zipalign -c 4` and `apksigner verify --verbose --print-certs`. The workflow fails unless both certificates match `android/EXPECTED-KEYSTORE-SHA256.txt`; it also proves the bundled APK contains `assets/web/data.AM` (≥ 40 MB) and that the live APK contains no bundled web assets.
3. **Live APK reuse** — the workflow fingerprints `android/**`, the app icon and the live URL. If the shell did not change since the previous release, it reuses the previous `Maktabatullah-live.apk` instead of rebuilding it, so the "generate only once" promise holds. App content updates still reach live users through the service worker.
4. **Windows job** (`windows-latest`) — stages the same files, wraps them in Electron, and builds a single portable EXE with `data.AM` embedded as an extra resource.
5. **Release job** — downloads the artifacts, writes `SHA256SUMS.txt` and `live-build.json`, generates the download table/changelog/install notes, and publishes a GitHub Release with all of them.

Download links always point at the latest release, so the README and client handbook never need editing for a new version:

- Live APK → `https://github.com/yasinULLAH/fatawa-and-fiqh/releases/latest/download/Maktabatullah-live.apk`
- Offline APK → `https://github.com/yasinULLAH/fatawa-and-fiqh/releases/latest/download/Maktabatullah-offline.apk` (stable alias; each release also attaches `Maktabatullah-vX.Y.Z-offline.apk`)
- Portable EXE → `https://github.com/yasinULLAH/fatawa-and-fiqh/releases/latest/download/Maktabatullah-portable.exe`

Signing: both APKs are signed with one permanent RSA 2048 keystore (validity 10,000 days) stored only in repository secrets. The local backup lives outside the repository; `android/EXPECTED-KEYSTORE-SHA256.txt` records its certificate fingerprint so CI can prove that the uploaded key is the same one. Keep the same key forever: Android then installs every future release over the previous one without uninstalling or losing data.

> Nothing is compiled on your own computer — GitHub's runners do all the work, which keeps the local disk and CPU free.

---

<a id="sec-13"></a>

## 13. Data, Privacy & Limits | ڈیٹا، رازداری اور حدود

**English.**
- **No server, no accounts, no analytics, no tracking.** All processing happens in the browser. Nothing is uploaded; there is no API key or backend.
- Bookmarks, notes, history and settings live in this browser's `localStorage`; the corpus cache lives in localForage (IndexedDB where available). Another browser or device starts empty unless you import a backup.
- Attached PDFs are read locally through object URLs; the files are never copied or transmitted. Access ends with the session/tab.
- **Backup** covers bookmarks, notes, history and settings only. It does not include `data.AM` or PDFs. Keep a copy of `data.AM` separately if you maintain a custom index.
- The index is **topic-level**, not full-text search inside PDF pages. A result is a heading/topic entry and its page pointer; the actual content is in the PDF.
- **PDFs are not included** for copyright reasons. Without a correctly placed or attached PDF folder, the viewer cannot display pages (the TOC still works).
- First load needs 61.8 MB of transfer/storage; search memory use grows with the corpus (about 222k bilingual records).
- Works best in current Chrome, Edge, Firefox and Safari. Very old browsers may lack lookbehind regex, `webkitdirectory`, Fullscreen API or service workers; core search still works but some conveniences degrade.
- YouTube-linked entries need internet and may be region/embed restricted.
- The search engine treats operator characters as syntax; if you want them literally, use **حرف بہ حرف** mode.

**اردو۔**
- **کوئی سرور، اکاؤنٹ، اینالیٹکس یا ٹریکنگ نہیں۔** ساری پروسیسنگ براؤزر میں ہوتی ہے۔ کچھ اپلوڈ نہیں ہوتا؛ کوئی API کلید یا بیک اینڈ نہیں۔
- بک مارکس، نوٹس، سرگزشت اور سیٹنگز اسی براؤزر کے `localStorage` میں؛ ڈیٹا کیش localForage (جہاں دستیاب ہو IndexedDB) میں۔ دوسرا براؤزر/ڈیوائس خالی شروع ہوتا ہے جب تک بیک اپ امپورٹ نہ کریں۔
- منسلک PDF لوکل object URLs سے پڑھی جاتی ہیں؛ فائلیں کاپی یا منتقل نہیں ہوتیں۔ رسائی سیشن/ٹیب کے ساتھ ختم ہو جاتی ہے۔
- **بیک اپ** صرف بک مارکس، نوٹس، سرگزشت اور سیٹنگز کا ہے۔ `data.AM` یا PDFs شامل نہیں۔ اپنا حسبِ ضرورت اشاریہ رکھیں تو `data.AM` الگ محفوظ رکھیں۔
- اشاریہ **موضوع کی سطح** کا ہے، PDF صفحات کے اندر مکمل متن کا نہیں۔ نتیجہ ایک عنوان/موضوع اور صفحہ کا اشارہ ہے؛ اصل متن PDF میں ہے۔
- **PDFs کاپی رائٹ کی وجہ سے شامل نہیں۔** درست جگہ یا منسلک فولڈر نہ ہو تو ویور صفحہ نہیں دکھا سکتا (فہرست پھر بھی کام کرتی ہے)۔
- پہلی لوڈنگ 61.8 MB منتقلی/اسٹوریج مانگتی ہے؛ تلاش کی یادداشت مجموعے کے ساتھ بڑھتی ہے (تقریباً 2,22,000 دو لسانی اندراجات)۔
- جدید Chrome، Edge، Firefox اور Safari بہترین۔ بہت پرانے براؤزر میں lookbehind regex، `webkitdirectory`، Fullscreen API یا سروس ورکر نہ ہوں تو بنیادی تلاش چلتی رہتی ہے مگر کچھ سہولتیں کم ہوتی ہیں۔
- یوٹیوب والے اندراجات کے لیے انٹرنیٹ اور علاقائی/ایمبیڈ اجازت ضروری۔
- انجن علامات کو syntax سمجھتا ہے؛ انہیں سادہ متن کی طرح ڈھونڈنا ہو تو **حرف بہ حرف** موڈ استعمال کریں۔

---

<a id="sec-14"></a>

## 14. Troubleshooting | مسائل کا حل

| Problem | Cause | Fix | حل |
|---|---|---|---|
| Stuck on "ڈیٹابیس لوڈ ہو رہا ہے" | `data.AM` missing/blocked, or `file://` restrictions | Serve over http/https; or choose `data.AM` from the error panel / Settings | مقامی سرور استعمال کریں یا فائل منتخب کریں |
| Data loads every visit | `localStorage`/localForage blocked or cleared (private mode) | Allow site data; avoid private windows; use backup | سائٹ ڈیٹا کی اجازت دیں |
| Search returns nothing | Too restrictive options, Latin-only query in Urdu mode, or operators | Turn on synonyms/ignore diacritics/any order; remove operators; try exact mode off | آپشن کھولیں، علامات ہٹائیں |
| "ریجیکس غلطی" banner | Unbalanced `()` / malformed pattern | Simplify the query; use operator chips | سوال آسان کریں، علامات بٹن استعمال کریں |
| PDF does not open | Wrong PDF base, missing file, or browser blocks local file | Settings → correct base or attach local folder; use **نئے ٹیب میں** | راستہ درست کریں یا لوکل فولڈر منسلک کریں |
| PDF page is blank | PDF has fewer pages than `#page` or file not downloaded | Open the book TOC and try the nearest page; verify the file | قریبی صفحہ آزمائیں، فائل چیک کریں |
| Bookmarks disappeared | Different browser/profile, cleared site data, private mode | Import the JSON backup; keep backups regularly | بیک اپ امپورٹ کریں |
| Import says invalid JSON | Wrong/corrupted file | Use a file exported by this app (`fatawa-backup.json`) | ایپ کا ایکسپورٹ کردہ فائل استعمال کریں |
| Old version keeps appearing | Service worker cache | Settings → clear app cache & reload; hard refresh | کیش صاف کر کے تازہ لوڈ کریں |
| PWA install option missing | Not HTTPS/localhost, or unsupported browser | Use HTTPS GitHub Pages/localhost; Chrome/Edge | HTTPS یا مقامی سرور استعمال کریں |
| Video won't play locally | Wrong folder base or browser file access | Set the correct folder in `vid.html`; use YouTube button | فولڈر راستہ درست کریں یا یوٹیوب استعمال کریں |
| Search feels slow on first query | One-time indexing of ~222k records | Wait for the first index to finish; later searches are fast | پہلی اشاریہ سازی کا انتظار کریں |
| Mobile layout cramped | Browser zoom / very small screen | Use bottom tabs, rotate device, adjust font size | نیچے ٹیب بار اور فونٹ سائز استعمال کریں |

---

<a id="sec-15"></a>

## 15. FAQ | اکثر پوچھے گئے سوالات

**Q. Is this a full-text search of the books?**
No. It searches a 221,899-entry topic/heading index; each entry points to a book page. Open the PDF to read the full text.

**Q. Are the PDFs included?**
No, for copyright reasons. The app indexes them; you provide the PDF folder or attach one locally.

**Q. Do I need the internet?**
Only the first time (to fetch `data.AM`) and for YouTube links. After caching, the app shell and search work offline.

**Q. Does it work on a phone?**
Yes. It is fully responsive, has a bottom tab bar, and can be installed as a PWA. PDF viewing depends on the phone browser's PDF support.

**Q. Where is my data stored? Can you see it?**
In your browser only. There is no backend, account, analytics or tracking. Clearing site data erases bookmarks/history/settings unless you exported a backup.

**Q. How do I move bookmarks to another computer?**
Settings → **بیک اپ ڈاؤن لوڈ (.json)**, then on the other device **بیک اپ بحال کریں (.json)**. Bookmarks alone can be exported from the bookmarks dialog.

**Q. Why does `نماز` also return `صلوۃ`?**
Synonyms are on by default. Turn **مترادفات** off to search only the typed word.

**Q. Why does an English query return Urdu results?**
English mode is off, so the app translates. Turn **انگریزی سرچ** on, or prefix with `!`.

**Q. Why does `prayer` also return `salah`, `salat` or `namaz`?**
Turn on the **انگریزی مترادفات** toggle. It works alongside both bilingual and English-direct search; turn it off to match only the typed English word.

**Q. How do I search only one book?**
Open **کتب**, pick the book, then **صرف اس کتاب میں تلاش**; or click a book name in any result. Remove with **ختم کریں ×**.

**Q. How do I find a PDF by file name?**
Enable English search (or type `!`) and enter the name, e.g. `!QAMOOS`.

**Q. Why is a highlighted word longer than what I typed?**
Highlighting expands to the whole Urdu word for context. The match is still valid.

**Q. Can I add my own books/index?**
Yes — replace `data.AM` with your own file in the same format, or load a local `.AM` file from Settings. Keep a backup of the original.

**Q. Can I change colors and font?**
Yes: three themes, font size 15–28 px, and three font families, all saved per browser.

**Q. How do I print a clean list?**
Search → filter/sort → export **پرنٹ / PDF**. The print stylesheet removes buttons and dialogs.

**Q. Why do bookmarks show a different book name?**
The book is resolved from the record's PDF/index key after indexing. If the data file changed, old bookmarks may reference outdated titles but still store their own text/href.

**Q. Is there a dark mode?**
Yes — **تاریک** theme, plus **مطالعہ (Sepia)** for long reading.

**Q. What happens when a new version is deployed?**
The service worker updates in the background and reloads once. If not, Settings → clear app cache & reload.

**Q. Does the backup include the 41 MB data file?**
No. It contains bookmarks, notes, history and settings.

**Q. Can several people use one installation?**
Each browser/profile has its own bookmarks, history and settings. The search corpus is shared only in the sense that it comes from the same `data.AM`.

**Q. Are there keyboard shortcuts?**
Yes: `/` or `Ctrl+K`, `Alt+F`, `Alt+L`, `Alt+B`, `Esc`, `Enter`. See section 9.

**Q. What is `vid.html` for?**
Index entries that point to a video/YouTube link open this player; it supports speed control and a local video folder.

**Q. Why does the first search take a moment?**
The app builds an in-memory index of ~222k records once per load; it shows progress and then searches in milliseconds.

**Q. How do I share a specific search?**
Copy the URL with `?q=…` (as used by `help.html`); the recipient gets the query pre-filled and executed.

---

<a id="sec-16"></a>

## 16. Contributing & License | شراکت اور لائسنس

Contributions, issues and feature requests are welcome. Fork the repository, create a feature branch, commit your changes, push, and open a pull request. Please keep the data format compatible and test both Urdu and English search paths.

شراکتیں، مسائل اور تجاویز خوش آئند ہیں۔ ریپوزٹری فورک کریں، فیچر برانچ بنائیں، تبدیلیاں کمٹ کریں، پش کریں اور پل ریکوئسٹ کھولیں۔ ڈیٹا فارمیٹ مطابق رکھیں اور اردو و انگریزی دونوں تلاش آزمائیں۔

Distributed under the **MIT License**. See [`LICENSE`](LICENSE). | **MIT لائسنس** کے تحت تقسیم۔

---

<a id="sec-17"></a>

## 17. Credits | اعترافات

- **Maktaba Jibreel / Maktabatullah** — the invaluable collection and index. | گراں قدر مجموعہ اور اشاریہ۔
- **jQuery** and **localForage** authors — shell and large client-side storage. | شیل اور بڑی کلائنٹ اسٹوریج۔
- **Yasin Ullah** — design, search engine, Urdu operator system, synonym and translation dictionaries. | ڈیزائن، سرچ انجن، اردو علامات، مترادفات اور ترجمہ۔
- All users and students who provide feedback and corrections. | تمام صارفین اور طلبہ جو رائے و اصلاح دیتے ہیں۔

<div align="center">

**Yasin Ullah** — Bannu Software Solutions
📱 WhatsApp: 0336-1593533

*Building innovative educational technology solutions for Pakistan and beyond*

</div>


---

## 🤲 Dua for Acceptance | دعائے قبولیت و التجا

> **وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ**
>
> *"Wa idh yarfa'u Ibrāhīmu al-qawā'ida mina al-bayti wa Ismā'īl, Rabbanā taqabbal minnā innaka anta as-Samī'u al-'Alīm."*
>
> **English Translation:** "And [mention] when Ibrāhīm was raising the foundations of the House and Ismā'īl, [saying], 'Our Lord, accept [this] from us. Indeed, You are the Hearing, the Knowing.'" — **Surah Al-Baqarah 2:127**
>
> **اردو ترجمہ:** "اور (وہ وقت بھی یاد کرو) جب ابراہیم (علیہ السلام) اور اسماعیل (علیہ السلام) بیت اللہ کی بنیادیں اٹھا رہے تھے (اور دعا مانگ رہے تھے کہ) **اے ہمارے رب! ہم سے (یہ خدمت) قبول فرما لے، بے شک تو ہی خوب سننے والا، خوب جاننے والا ہے۔**" — **سورۃ البقرۃ ۲:۱۲۷**

**عاجزانہ التجا و دعا (Urdu):**

یا اللہ! یا ارحم الراحمین! یا اکرم الاکرمین! اے ہمارے خالق و مالک، اے بے سہاروں کے سہارے اور اے ٹوٹے دلوں کے ملجا و ماویٰ!

ہم نہایت عاجزی، انکساری، شرمندگی اور شکستہ دلی کے ساتھ تیرے درِ اقدس پر ہاتھ پھیلائے کھڑے ہیں۔ ہماری کوئی اوقات نہیں، ہماری کوئی حیثیت نہیں، نہ ہمارا علم تیرے لائق ہے اور نہ ہماری یہ ٹوٹی پھوٹی محنت تیری عظمت کے شایانِ شان ہے — اگر تیرا فضل و کرم شاملِ حال نہ ہو تو ہم کچھ بھی نہیں۔ یا اللہ! جیسے تو نے سیدنا ابراہیم اور سیدنا اسماعیل علیہما السلام کی اس دعا کو شرفِ قبولیت بخشا تھا، آج اسی سنتِ ابراہیمی کے صدقے، اپنے پیارے حبیب حضرت محمد مصطفیٰ ﷺ کے طفیل، اپنی بے پایاں رحمت سے ہماری اس ناچیز سی کوشش، اس پروجیکٹ اور اس ادنیٰ سی خدمت کو اپنی بارگاہِ عالیہ میں شرفِ قبولیت عطا فرما۔

یا اللہ! اس کام کو ہم سے **قبولِ عامہ، قبولِ تامہ اور قبولِ دائمہ** عطا فرما۔ اسے ہر قسم کے ریا، دکھاوے، عُجب، تکبر، فخر اور نفسانی آمیزش سے پاک رکھ، اور اسے صرف اور صرف اپنی خالص رضا کے لیے خالص بنا دے۔ یا اللہ! ہم سے اس کام کے دوران جو بھی کوتاہیاں، غلطیاں، لغزشیں اور کمی رہ گئی ہوں، تو اپنے عفو و درگزر سے انہیں معاف فرما اور اپنی قدرتِ کاملہ سے انہیں خیر اور نفع سے بدل دے۔

یا اللہ! اس کاوش کو قیامت تک آنے والی پوری امتِ مسلمہ کے لیے علمِ نافع، ہدایت، خیر اور برکت کا ذریعہ بنا دے۔ اسے ہمارے لیے، ہمارے والدین کے لیے، ہمارے اساتذہ، مشائخ، اہلِ خانہ، احباب اور ہر اس شخص کے لیے جس نے اس کام میں ذرہ برابر بھی حصہ لیا یا اس سے فائدہ اٹھایا، **صدقۂ جاریہ، ذخیرۂ آخرت، نجات کا سبب اور تیری رضا و جنت الفردوس میں بلندیِ درجات کا ذریعہ** بنا دے۔ یا اللہ! اس کی وجہ سے ہمیں کبھی مایوسی، تکلیف یا رسوائی نہ دکھا، بلکہ اس کے نور کو دنیا کے کونے کونے تک پہنچا دے اور مرنے کے بعد بھی ہماری قبروں میں اس کی ٹھنڈک اور روشنی پہنچاتا رہ۔

یا اللہ! ہمارے دلوں کو توڑ دے مگر اپنی یاد اور محبت سے جوڑ دے، ہمارے ہاتھوں سے صرف وہی کام لے جو تجھے پسند ہو، اور ہمارا خاتمہ ایمان، عافیت اور تیری مکمل رضا پر فرما۔ یا اللہ! تو ہی سننے والا ہے، تو ہی جاننے والا ہے، تیرے سوا ہمارا کوئی نہیں — پس تو اسے قبول فرما لے، قبول فرما لے، قبول فرما لے!

**آمِین، ثم آمِین، یا رب العالمین، برحمتک یا ارحم الراحمین۔**

**Heartfelt Arabic Supplication:**

*اللَّهُمَّ إِنَّا نَسْأَلُكَ بِذِلَّتِنَا وَعَجْزِنَا وَافْتِقَارِنَا إِلَيْكَ، وَبِاسْمِكَ الْأَعْظَمِ وَرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ، أَنْ تَتَقَبَّلَ مِنَّا هَذَا الْعَمَلَ الْيَسِيرَ قَبُولًا عَامًّا تَامًّا دَائِمًا خَالِصًا لِوَجْهِكَ الْكَرِيمِ. اللَّهُمَّ اجْعَلْهُ عِلْمًا نَافِعًا، وَصَدَقَةً جَارِيَةً، وَذُخْرًا لَنَا وَلِوَالِدَيْنَا وَلِمَشَايِخِنَا وَلِلْمُسْلِمِينَ أَجْمَعِينَ يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ. اللَّهُمَّ طَهِّرْ نِيَّاتِنَا مِنَ الرِّيَاءِ وَالْعُجْبِ وَالسُّمْعَةِ، وَاغْفِرْ تَقْصِيرَنَا وَزَلَّاتِنَا، وَانْفَعْ بِهِ عِبَادَكَ إِلَى يَوْمِ الدِّينِ، إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ. آمِينَ يَا رَبَّ الْعَالَمِينَ.*

**Humble English Dua:**

*O Allah, Most Merciful of all who show mercy, we stand before You in utter humility, helplessness, and need — fully aware that our knowledge is small, our effort is imperfect, and we have nothing worthy of Your Majesty except Your boundless grace. Just as You accepted the supplication of Prophet Ibrahim and Prophet Ismail (peace be upon them), we beg You, for the sake of Your beloved Messenger ﷺ and Your infinite mercy, to accept this humble work from us with **complete, universal, and everlasting acceptance (Qabool-e-Aama, Taama, and Daima)**.*

*Purify our intentions from every trace of showing off, pride, or self-admiration, and make it purely for Your noble Countenance. Forgive every shortcoming, mistake, and oversight in it. Make it beneficial knowledge, a source of guidance for the Ummah until the Day of Judgment, and an enduring charity (Sadaqah Jariyah), a treasure for the Hereafter, and a means of forgiveness and elevation for us, our parents, our teachers, our elders, our families, and everyone who contributed to or benefited from it. Indeed, You alone are the All-Hearing, the All-Knowing. **Ameen, thumma Ameen, Ya Rabbal Alameen.***
