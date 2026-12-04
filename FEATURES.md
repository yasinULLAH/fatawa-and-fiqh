# 🕋 Maktabatullah — Fatawa & Fiqh Search Engine
## 📊 Comprehensive Feature & Module Report

**Application:** Maktabatullah / Maktaba Jibreel Advanced Search Engine
**Type:** Offline-first, static, single-page research application (PWA)
**Version:** 3 (service worker `maktabatullah-v3`, data flag `db = "3"`)
**Author:** Yasin Ullah — Bannu Software Solutions
**Platforms:** Desktop and mobile browsers (Chrome, Edge, Firefox, Safari); installable PWA
**Backend:** None — 100% client-side

> This report documents every module, capability, interaction and data flow present in the current build, including the additions made after the original release: the rewritten operator engine, six search toggles, books directory with per-book TOC, in-app PDF viewer, local PDF attachment, bookmarks with notes, JSON backup/restore, themes and typography, service-worker offline shell, mobile tab bar, help page and video player.

**At a glance**

| Metric | Value |
|---|---|
| Indexed topic records | **221,899** |
| Referenced book volumes | **620** |
| Data file size | **41,601,935 bytes (~41.6 MB)** |
| Urdu synonym groups | **272 definitions / 265 unique groups** |
| English → Urdu dictionary | **~9,973 term pairs** + Islamic phrase map |
| Search operators | **12 one-tap chips** plus extended forms (`x:y`, distance ranges, quotes, grouping) |
| Search toggles | **6** |
| Result batch size | **50 rows** (auto-load + manual) |
| Export formats | **4** (TXT, CSV, HTML, Print/PDF) |
| Backup format | Versioned JSON (`version: 2`) |
| Storage | `localStorage` (settings/bookmarks/history) + localForage `QuranData` |

---

## 🧩 Module & Feature Matrix

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Access & Data Behaviour |
|---|---|---|
| **🔍 Core Search Engine**<br>✅ 221,899-record in-memory index<br>✅ Multi-clause boolean matching<br>✅ Case-insensitive evaluation<br>✅ Search timing in milliseconds<br>✅ Empty-state and error handling<br>✅ `?q=` deep-link search<br>✅ 50-result incremental rendering | ⚡ Millisecond scans across the full corpus<br>📊 `Total Result` + elapsed-time readout<br>🧠 Compiled clause/token model with AND-inside/OR-between semantics<br>🔗 Any `index.html?q=…` or help link pre-fills and runs a query<br>♻️ Search state retained for sort/filter/export | 🔐 Fully client-side; no query leaves the device<br>🧾 Invalid patterns reported in an error banner instead of failing silently<br>💾 No network call per search<br>👁️ Results limited to what the local index contains |
| **✍️ Urdu Operator Language**<br>✅ `۔` zero-or-more characters<br>✅ `،` one-or-more characters<br>✅ `'` optional single character<br>✅ `؎` / `ْ` exactly one character<br>✅ `؟` zero-to-two characters<br>✅ `؛` previous token optional<br>✅ `ٓ` optional letter between characters<br>✅ `/` OR between words<br>✅ `&` (or pipe) OR between phrases<br>✅ `٪` / `%` whole-word match<br>✅ `٭` start anchor<br>✅ `x:y` either-character class<br>✅ `1۔3` distance range<br>✅ `!` English/PDF shortcut<br>✅ `"` lazy wildcard<br>✅ `()` grouping | 🧠 Regex power without regex syntax<br>🔤 Natural Urdu punctuation doubles as operators<br>🎯 Root, partial-spelling, optional-letter and distance searches<br>🧩 Multi-clause union queries<br>📚 In-app operator chips with tooltips<br>🧪 Clickable sample queries in help | 🔐 Operators only affect the local query compiler<br>🛡️ Escaped literals in exact mode prevent accidental patterns<br>⚠️ Malformed groups surface a readable error<br>👁️ `!` also switches the English toggle on visually |
| **🔄 Urdu Synonym Expansion**<br>✅ 272 synonym definitions<br>✅ 265 de-duplicated groups<br>✅ Fiqhi terminology (نماز/صلوۃ، حیض/ماہواری، زکات/زکوۃ)<br>✅ Compound-word matching<br>✅ Short-term exact-match guard<br>✅ Whole-word synonyms supported<br>✅ Deduplicated alternatives | 🧠 Automatic semantic broadening<br>📖 Captures `inp.rp(...)` groups at startup<br>🔁 Same synonym never added twice<br>✂️ Disabled automatically in English-direct mode<br>🚫 Ignored in exact mode and on operator-bearing tokens | 🔐 Local dictionary only<br>💾 No external calls<br>👁️ User can disable with one toggle<br>📊 Group count displayed on the home dashboard |
| **🇬🇧 English → Urdu & English-Direct Search**<br>✅ ~9,973 bilingual term pairs<br>✅ Islamic phrase map (`how to pray`, `sajdah sahw`, `islamic banking`)<br>✅ Longest-phrase-first replacement<br>✅ Multi-sense `/` alternatives<br>✅ English stopword filtering<br>✅ PDF filename search in direct mode<br>✅ `!` prefix shortcut | 🌐 English queries automatically converted to Urdu<br>📚 English book/PDF names searchable (`!QAMOOS`)<br>🔀 Synonyms and English modes mutually exclusive<br>🧹 Untranslated Latin text removed to avoid empty matches<br>🈯 Fallback: if nothing translates, returns zero results clearly | 🔐 Dictionary loaded from local JS files<br>💾 No translation service or API<br>👁️ Toggle state visible and mutually enforced<br>🧾 Query text sanitized before compilation |
| **🕌 Diacritics & Letter Normalization**<br>✅ Arabic/Urdu harakat stripping<br>✅ `آ/أ/إ/ٱ → ا`<br>✅ `ي/ى/ئ → ی`<br>✅ `ہ/ھ/ة/ۃ/ه → ہ`<br>✅ `ك → ک`, `ؤ → و`<br>✅ Index map back to original text<br>✅ Whole-word highlight expansion | 🔤 Spelling variants no longer hide results<br>📖 Both corpus and query normalized consistently<br>🎯 Highlights land on the correct original letters<br>🔍 Optional via **اعراب نظرانداز**<br>📐 Handles diacritics inside matched words | 🔐 On-device normalization<br>🧾 Original text preserved for display/export<br>👁️ Toggle lets purists search the raw form<br>💾 No mutation of `data.AM` |
| **🎛️ Search Modes & Toggles**<br>✅ Synonyms (default on)<br>✅ English search (default off)<br>✅ Ignore diacritics (default on)<br>✅ Ignore word order (default on)<br>✅ Character-by-character literal mode<br>✅ Live/debounced search<br>✅ Book-scope selection<br>✅ Enter-to-search<br>✅ Clear-input control | 🧠 Six independent behaviours, visually active/inactive<br>⏱️ 280 ms debounce for live mode<br>📌 Any-order = all tokens somewhere; strict = in typed order<br>🔒 Exact mode bypasses operators/translation<br>🖱️ One-click book scoping | 🔐 State held per session; settings persisted where applicable<br>👁️ Enabling synonyms disables English, and vice versa<br>⚠️ Live search can be heavy on very old devices<br>🧾 Toggles re-run the current query immediately |
| **📄 Results & Highlighting**<br>✅ Sequence numbers<br>✅ Yellow query highlights<br>✅ Green secondary-filter highlights<br>✅ Overlap merging<br>✅ Urdu word-boundary expansion<br>✅ Book link + page tag<br>✅ Open / TOC / Copy citation / Bookmark actions<br>✅ Empty-state guidance | 🖍️ Context-aware highlights that mark the whole word<br>📚 One-click "only this book" from a result<br>📋 Citation copy: `topic — book، صفحہ N`<br>⭐ Bookmark state reflected instantly<br>📱 Touch-friendly action buttons | 🔐 All rendered text HTML-escaped<br>🛡️ Prevents markup injection from data<br>🧾 Up to 60 highlight ranges per regex per record<br>👁️ Actions available without leaving the list |
| **♾️ Incremental Paging**<br>✅ 50 results per batch<br>✅ "مزید دکھایئے (X / Y)" button<br>✅ Auto-load near page bottom<br>✅ Preserves scroll position<br>✅ Works with sort and filter | ⚡ Fast first paint even with thousands of matches<br>🖱️ Manual or automatic continuation<br>📊 Progress counter in the button<br>🔄 Re-render resets cleanly on new search | 🔐 No server pagination<br>💾 Entire result set stays in memory for export<br>👁️ Loading stops when all results are shown |
| **🧹 Secondary Result Filter**<br>✅ Filters only current matches<br>✅ Same operator syntax<br>✅ Green highlight layer<br>✅ `X (از Y)` count<br>✅ Clear restores full set<br>✅ `Alt+F` shortcut | 🎯 Two-stage research: broad search → narrow refinement<br>⚡ No corpus re-scan<br>🖍️ Distinguishes refinement hits visually<br>📉 Instantly reduces large result lists | 🔐 Local only<br>🧾 Invalid filter shows an error, original set retained<br>👁️ Input disabled until results exist<br>💾 Filter clears automatically on a new empty query |
| **↕️ Sorting**<br>✅ Original index order<br>✅ Book title (Urdu collation)<br>✅ Page number<br>✅ Shortest raw title | 📚 Group by book for systematic reading<br>📄 Page order for page-by-page work<br>✂️ Short titles for quick scanning<br>🔁 Sort applies to current filtered set | 🔐 Client-side array sorting<br>💾 No data mutation<br>👁️ Dropdown is always visible with results |
| **📤 Export & Print**<br>✅ TXT list<br>✅ CSV (UTF-8 BOM)<br>✅ Standalone HTML report<br>✅ Print / Save as PDF<br>✅ Print-optimized stylesheet<br>✅ Toast confirmation<br>✅ Empty-set guard | 📊 CSV columns: Topic, Book, Page, PDF<br>🖨️ Hides nav, actions, modals and tab bar when printing<br>📄 Prevents result rows from splitting across pages<br>💾 One-click Blob download<br>📱 Mobile print where supported | 🔐 Export only what is currently visible/filtered<br>🧾 HTML output escaped<br>📝 No server upload<br>⚠️ Shows a toast if there is nothing to export |
| **🕘 Search History**<br>✅ Recent-query chips<br>✅ Click to re-run<br>✅ Remove one (×)<br>✅ Right-click / long-press delete<br>✅ Clear all<br>✅ 25–30 item cap<br>✅ Legacy history migration | 🔁 Fast repetition of daily queries<br>🧹 Individual or bulk cleanup<br>💾 Persisted per browser<br>📦 Included in backups<br>🔄 Legacy `searchT` format imported once | 🔐 Stored in `localStorage` only<br>👁️ Visible only to this browser profile<br>🗑️ Clearing site data removes it unless backed up |
| **🏠 Home Dashboard**<br>✅ Four live statistics<br>✅ 10 starter topic chips<br>✅ 18 random highlights<br>✅ Shuffle button<br>✅ Corpus/book counters in header<br>✅ Responsive stat grid | 📊 Total issues, books, synonym groups, English terms<br>⚡ One-click entry into common topics<br>🎲 Discovery of unfamiliar rulings<br>🔄 New random set on demand | 🔐 Counts derived from local data<br>👁️ Stats update after indexing<br>💾 No personal data displayed |
| **📚 Books Directory**<br>✅ All 620 books<br>✅ Per-book topic counts<br>✅ Search by Urdu title<br>✅ Search by PDF filename<br>✅ Normalized matching<br>✅ Two-pane desktop layout<br>✅ Mobile-friendly list | 🔎 Instant book lookup<br>🔤 Spelling-insensitive search<br>📖 Select a book to load its TOC<br>🔢 Entry counts guide research<br>🎯 Direct path to book-scoped search | 🔐 Local index only<br>👁️ `/Alt+L`, header button, picker, or mobile tab<br>💾 No book file access required to browse |
| **📑 Per-Book Table of Contents**<br>✅ Page-sorted entries<br>✅ Topic + page tags<br>✅ TOC-specific search<br>✅ Open entry from TOC<br>✅ Highlight and scroll to current page<br>✅ "Search only this book" action | 📖 Read a book's structure without opening it<br>🎯 Jump directly to a topic<br>📌 Current page kept in view<br>🧭 Filter the whole search to this volume | 🔐 Local only<br>👁️ Highlights the referenced page<br>💾 TOC regenerated from the index on demand |
| **🎯 Book-Scoped Search**<br>✅ Active-filter strip<br>✅ Book title display<br>✅ Clear (×) control<br>✅ Applies to all next searches<br>✅ Accessible from results, directory, TOC | 🔬 Deep-dive into one volume<br>🚫 Excludes unrelated books<br>⚡ Instant narrowing<br>🧹 One click to restore global search | 🔐 Session-scoped filter<br>👁️ Visible strip prevents confusion<br>💾 Cleared on reload |
| **📄 PDF Viewer**<br>✅ Embedded iframe at `#page=N`<br>✅ Book title + page in header<br>✅ Fullscreen mode<br>✅ Open in new tab<br>✅ Jump to book TOC<br>✅ Path notice banner<br>✅ Dismiss notice<br>✅ Clean close/reset | 📖 Read the referenced page in context<br>🖥️ Fullscreen for long reading<br>🔗 New tab for external tools<br>🧭 TOC for adjacent topics<br>ℹ️ Explains loading source when a file fails | 🔐 No file upload<br>🧾 Resolved path shown to user<br>💾 Closing resets the frame and exits fullscreen<br>⚠️ Missing PDFs degrade gracefully to TOC/path guidance |
| **💻 Local PDF Attachment**<br>✅ Directory picker (`webkitdirectory`)<br>✅ Case-insensitive filename map<br>✅ Object-URL loading<br>✅ Attached-file counter<br>✅ No copying/uploading<br>✅ Overrides base path when matched | 📂 Use copyrighted PDFs without hosting them<br>⚡ Instant local page loads<br>🔒 Files stay on the device<br>🔄 Re-attach per session | 🔐 Browser-granted read access only<br>🧾 Nothing transmitted or stored permanently<br>👁️ Status line reports count<br>⚠️ Mapping ends with the session |
| **🎬 Video / YouTube Entries**<br>✅ Detects YouTube result links<br>✅ Opens centered popup player<br>✅ Title passed to player<br>✅ "Watch on YouTube" button<br>✅ Speed control 1x–2x<br>✅ Configurable local video folder<br>✅ Error guidance | 🎥 Handles multimedia index entries<br>🎛️ 1x, 1.25x, 1.5x, 1.8x, 2x<br>💾 Remembers video base path<br>↩️ Return-to-search button<br>🔊 Native video controls | 🔐 Uses public YouTube links<br>🧾 Local path stored in `localStorage` (`maktab_video_base`)<br>🌐 YouTube requires internet<br>⚠️ Local playback depends on browser file access |
| **⭐ Bookmarks**<br>✅ Toggle from any result<br>✅ Star state (☆/★)<br>✅ Header + mobile badges<br>✅ Full record snapshot<br>✅ Search bookmarks<br>✅ Open original page<br>✅ Delete one<br>✅ Clear all with confirmation<br>✅ JSON export | 🔖 Build a personal research list<br>💾 Survives reloads<br>🔍 Find saved items by text/note<br>📤 Portable JSON<br>🧾 Preserves topic/book/pdf/page/href/timestamp | 🔐 `localStorage` (`maktab_bookmarks_v2`)<br>👁️ Per browser profile only<br>🗑️ Clear-all asks for confirmation<br>📦 Included in full backup |
| **📝 Personal Notes**<br>✅ Per-bookmark note field<br>✅ Auto-save on change<br>✅ Toast confirmation<br>✅ Included in bookmark search<br>✅ Exported with bookmarks/backup | ✍️ Record why a citation matters<br>🔎 Retrieve notes later<br>📚 Combine citation + commentary<br>💾 No length limit enforced beyond browser storage | 🔐 Notes never leave the device<br>👁️ Only visible in the bookmarks dialog<br>📦 Backed up in JSON |
| **💾 Backup & Restore**<br>✅ Versioned JSON (`version: 2`)<br>✅ Bookmarks + notes<br>✅ Search history<br>✅ Theme, font size, font family<br>✅ PDF base path<br>✅ Export timestamp<br>✅ Validated import<br>✅ Error on malformed JSON | 📦 One-file migration between devices<br>🕒 Human-readable snapshot<br>🔄 Partial restore of valid sections<br>✅ Toast success feedback<br>🛡️ Invalid files rejected safely | 🔐 User-initiated download only<br>🧾 No cloud, account or sync<br>⚠️ Does not include `data.AM` or PDFs<br>💾 Local attachment not persisted |
| **⚙️ Settings Hub**<br>✅ PDF base path + reset<br>✅ Local PDF folder picker<br>✅ Theme selector<br>✅ Font-size slider (15–28 px)<br>✅ Font-family selector<br>✅ Live DB counters<br>✅ Clear cache & reload<br>✅ Reload `data.AM`<br>✅ Load custom `.AM`<br>✅ Backup/restore | 🎛️ Central configuration for all preferences<br>🔁 Recover from stale caches<br>📂 Swap datasets without code changes<br>📊 See corpus size at a glance<br>♻️ Refresh data on demand | 🔐 Admin/user-controlled local settings<br>🧾 Destructive actions confirm first<br>👁️ Values persist across sessions<br>⚠️ Cache clear unregisters service workers |
| **🎨 Themes & Typography**<br>✅ Light theme<br>✅ Sepia study theme<br>✅ Dark theme<br>✅ One-click theme cycling button<br>✅ Meta theme-color sync<br>✅ Font-size control<br>✅ Three font families<br>✅ RTL layout<br>✅ `dir="auto"` inputs | 🌗 Day/night reading comfort<br>👁️ Larger text for accessibility<br>📖 Nastaliq or clean UI fonts<br>📱 Mobile status-bar color matches theme<br>🖨️ Print forces high-contrast white/black | 🔐 Preferences in `localStorage`<br>👁️ Applied on load, before results render<br>🧾 CSS variables only, no remote fonts required<br>💾 Restored from backups |
| **📱 Responsive & Mobile UI**<br>✅ Bottom tab bar (search/books/bookmarks/settings)<br>✅ Active-tab highlighting<br>✅ Bookmark badge<br>✅ Bottom-sheet dialogs<br>✅ Drag handle<br>✅ Wrapping toolbars<br>✅ Notch-safe viewport<br>✅ Touch-friendly targets | 📲 App-like phone experience<br>🧭 One-thumb navigation<br>👁️ Desktop nav hides on small screens<br>🔄 Dialog ↔ tab state sync<br>📐 Grids collapse gracefully | 🔐 Same local data on phone and desktop (per device)<br>👁️ No feature loss on mobile except desktop shortcuts<br>💾 PWA install supported |
| **📲 PWA & Offline Shell**<br>✅ Web app manifest<br>✅ 192×192 icon<br>✅ Standalone display<br>✅ Theme/background colors<br>✅ Service worker precache<br>✅ Network-first app shell<br>✅ Cache-first static assets<br>✅ Old-cache cleanup<br>✅ `skipWaiting` + `clients.claim`<br>✅ Single reload on update<br>✅ `.am`/`.pdf` excluded | 🌐 Works offline after first load<br>🏠 Installable home-screen app<br>⚡ Fast repeat launches<br>🔄 Updates propagate automatically<br>🎯 Large data handled separately via localForage<br>🔒 Registration only in secure contexts | 🔐 HTTPS/localhost required for SW<br>🧾 Shell assets cached locally<br>💾 Corpus cached under `QuranData`<br>⚠️ PDFs are never cached by the SW |
| **⏳ First-Load Data Pipeline**<br>✅ XHR download with progress<br>✅ MB + percentage display<br>✅ 41,601,935-byte fallback total<br>✅ Monotonic progress bar<br>✅ 99% cap until parsing<br>✅ localForage write (`QuranData`)<br>✅ `db = "3"` cache flag<br>✅ Retry action<br>✅ Local-file fallback<br>✅ Chunked indexing (35k records) | 📊 Clear feedback on a large first load<br>⚡ Subsequent loads skip the network<br>🧠 In-memory index built in batches<br>🛟 Recoverable from missing/blocked data<br>📂 Works with a user-supplied `.AM` | 🔐 Data file stays local after download<br>🧾 No credentials or tracking<br>💾 Browser storage usage ~42 MB<br>⚠️ Private mode may discard the cache |
| **🧠 Corpus Indexer**<br>✅ Line and `--1--` splitting<br>✅ Anchor/HTML parsing<br>✅ Topic/book/page extraction<br>✅ PDF filename extraction<br>✅ Book grouping<br>✅ Title sorting<br>✅ Normalized search text<br>✅ Page-hash parsing<br>✅ Plain-text fallback<br>✅ Synchronous mode for deep links | 🏗️ Turns a 41 MB text file into a queryable model<br>📚 Builds 620 book objects<br>🔗 Keeps href/page for navigation<br>⚡ Async indexing keeps UI responsive<br>🎯 Deep-linked searches index immediately | 🔐 Entirely local parsing<br>🧾 Malformed lines skipped safely<br>💾 Index lives in memory per session<br>⚠️ Large corpora consume RAM |
| **🆘 Error Handling & Feedback**<br>✅ Toast notifications<br>✅ Red error banner<br>✅ Info banner style<br>✅ Regex error messages<br>✅ Load-failure panel<br>✅ Retry + file pickers<br>✅ Confirmation dialogs<br>✅ Empty states<br>✅ Invalid-backup detection | 💬 Immediate, non-blocking feedback<br>🛟 Multiple recovery paths<br>🧭 Clear next-step guidance<br>🔔 2.4-second toasts<br>⚠️ Destructive actions gated | 🔐 Errors never expose stack traces to users<br>🧾 Messages are user-readable Urdu<br>👁️ Banners dismiss on the next successful action |
| **🔤 RTL, Urdu & Accessibility**<br>✅ `lang="ur" dir="rtl"`<br>✅ Nastaliq typography<br>✅ Auto-direction inputs<br>✅ LTR paths/code<br>✅ Keyboard shortcuts<br>✅ Visible focusable controls<br>✅ Semantic buttons and labels<br>✅ High-contrast print mode<br>✅ Adjustable text size | 🇵🇰 Native Urdu reading experience<br>⌨️ `/`, `Ctrl+K`, `Alt+F/L/B`, `Esc`, `Enter`<br>📐 Correct punctuation direction<br>👁️ Larger fonts for low vision<br>🖨️ Legible printed output | 🔐 No special permissions<br>👁️ Shortcuts disabled inside text fields where appropriate<br>📱 Touch alternatives for all shortcuts<br>💾 Preferences persisted |
| **📖 Help & Onboarding**<br>✅ In-app help modal<br>✅ Full operator table<br>✅ Clickable sample queries<br>✅ Standalone `help.html`<br>✅ YouTube tutorial link<br>✅ Toggle explanations<br>✅ Shortcut list<br>✅ `?q=` demo links | 🎓 Learn operators by trying them<br>🔗 Shareable examples<br>🧭 Separate full guide page<br>📺 Video learning path<br>🆕 Low-training onboarding | 🔐 Static local pages<br>👁️ Help modal preserves current search<br>🌐 YouTube link opens externally |
| **🗃️ Data Integrity & Privacy**<br>✅ No backend or accounts<br>✅ No analytics/tracking<br>✅ No cookies for tracking<br>✅ HTML escaping on render<br>✅ Escaped regex literals<br>✅ Local-only storage<br>✅ User-controlled export<br>✅ Confirmation for deletion | 🔒 Research privacy by design<br>🛡️ Output encoding mitigates injection<br>📦 Portable, transparent JSON data<br>🧹 User can clear everything from settings/browser<br>🌐 Only YouTube links leave the device | 🔐 Data resides in the user's browser/profile<br>👁️ No third party can read history/bookmarks<br>⚠️ Clearing site data is irreversible without backup<br>📄 PDFs remain wherever the user stores them |
| **⚡ Performance & Reliability**<br>✅ Pre-built in-memory index<br>✅ 50-row render batches<br>✅ Debounced live search<br>✅ 60-match highlight guard<br>✅ Chunked indexing<br>✅ Cached corpus via localForage<br>✅ Cached app shell via SW<br>✅ Object URLs for local PDFs<br>✅ No per-keystroke network calls | 🚀 Fast repeat searches<br>📱 Responsive UI during indexing<br>🧠 Controlled memory growth<br>♻️ Instant reopen after first load<br>🔋 Fewer network requests | 🔐 Cache is same-origin only<br>🧾 Stale-cache recovery via settings<br>💾 Storage quota applies<br>⚠️ First search after each load waits for indexing |
| **🌐 Deployment & Portability**<br>✅ Static hosting ready<br>✅ GitHub Pages compatible<br>✅ Localhost testing<br>✅ `file://` fallback with manual data picker<br>✅ Shareable `?q=` URLs<br>✅ Custom dataset support<br>✅ No build step<br>✅ No dependencies to install | 📦 Copy files and run<br>☁️ Deploy on any static host<br>🔗 Deep-link teaching material<br>🧩 Swap datasets without code changes<br>🧑‍💻 Easy maintenance | 🔐 HTTPS recommended for PWA<br>🧾 No server configuration or secrets<br>💾 PDF folder optional and external<br>⚠️ Copyrighted PDFs should not be published |

---

## 🏆 System Highlights

| 🌟 Category | 🎯 Key Achievements |
|---|---|
| **🔍 Search Intelligence** | A custom Urdu operator language with 12 one-tap symbols plus extended forms, boolean clauses, synonym expansion, English translation, diacritic normalization, strict/any-order modes, literal mode and live search — all compiled and evaluated in the browser. |
| **📚 Corpus Scale** | 221,899 indexed topics across 620 volumes, grouped into a searchable book model with per-book tables of contents and page-level navigation. |
| **📖 Reading Workflow** | Results → book page → in-app PDF viewer → TOC → next topic, with local copyrighted PDFs attachable without any upload. |
| **🗂️ Research Management** | Bookmarks with personal notes, searchable saved items, JSON export, and a complete versioned backup of bookmarks, notes, history and settings. |
| **📱 Accessibility & Language** | Urdu-first RTL interface, three themes, adjustable 15–28 px result text, three font families, mobile tab navigation, keyboard shortcuts, and plain-Urdu help. |
| **🌐 Offline Reliability** | Service-worker app shell plus a 41.6 MB corpus cached in localForage; after the first load, searching continues without internet. |
| **🔒 Privacy by Design** | No backend, no accounts, no analytics, no tracking. All queries, bookmarks, notes and settings stay on the user's device. |
| **🧩 Maintainability** | Entire application in one HTML file plus focused helpers, no build pipeline, no package install, dataset swappable at runtime. |

---

## 🔄 End-to-End Workflows

| Workflow | Steps | Modules Involved |
|---|---|---|
| **First launch** | Open app → progress overlay (MB/%) → corpus cached → index built → home stats appear | PWA shell, data pipeline, indexer, dashboard |
| **Everyday research** | Type query → choose toggles → search → scan highlights → open PDF page | Search engine, toggles, results, PDF viewer |
| **Precision search** | Enable/disable order → add operators (`۔`, `٪`, `٭`, `؛`) → search → refine | Operator engine, results, secondary filter |
| **Book deep dive** | Open books directory → find book → view TOC → "search only this book" → search → clear scope | Directory, TOC, book-scope filter, search |
| **Save & cite** | Bookmark result → open bookmarks → add note → copy citation → export JSON | Bookmarks, notes, clipboard, export |
| **Print/Share** | Search → filter/sort → export TXT/CSV/HTML or print | Filter, sort, export, print stylesheet |
| **Device migration** | Settings → backup download → new device → restore → verify | Backup/restore, settings |
| **Offline use** | Load once → install PWA → disconnect → search → attach local PDFs | SW, localForage, local PDF attachment |
| **Dataset swap** | Settings → load `.AM` file → reindex → search | Data pipeline, indexer, settings |
| **Troubleshooting** | Check banner → clear cache/reload → reload data → restore backup | Error handling, settings, backup |

---

## 🗂️ Technical Inventory

| File | Role |
|---|---|
| `index.html` | Full application: markup, CSS themes, search compiler, indexer, viewer, bookmarks, settings, PWA registration |
| `data.AM` | UTF-8 topic index — 221,899 records, 620 PDFs, 41.6 MB |
| `eng_ur_db.js` | Global `a` string with ~9,973 English–Urdu pairs |
| `fatawa_eng.js` | `window.FATAWA_ENG_MAP` Islamic phrase dictionary |
| `fatawa.js` | 272 `inp.rp(...)` synonym definitions |
| `localforage.js` | Large client-side storage wrapper (`QuranData`) |
| `jquery.min.js` | Loaded with the shell (legacy support) |
| `help.html` | Standalone Urdu operator/shortcut guide with `?q=` demos |
| `vid.html` | Video player (title, YouTube button, speed, local base path) |
| `sw.js` | Service worker `maktabatullah-v3` (precache + runtime strategies) |
| `manifest.webmanifest` | PWA metadata (standalone, colors, icon) |
| `icon.png` | Application icon |
| `PDF/some.txt` | Placeholder — PDFs are not distributed |

**Persistent keys:** `maktab_theme`, `maktab_font_size`, `maktab_font_family`, `maktab_pdf_base`, `maktab_video_base`, `maktab_bookmarks_v2`, `maktab_history_v2`, `searchT` (legacy), `db`; localForage: `QuranData`.

**Browser APIs used:** XMLHttpRequest, FileReader, Blob + object URLs, LocalStorage, IndexedDB (via localForage), Cache API, Service Worker, Clipboard API, Fullscreen API, `webkitdirectory`, URLSearchParams.

---

## ⚠️ Scope, Assumptions & Limitations

| Item | Detail |
|---|---|
| **Search scope** | Topic/heading index only — not full-text search inside PDF pages. |
| **PDF availability** | Not bundled for copyright reasons; users must place PDFs at the configured path or attach a local folder. |
| **First load** | Requires ~42 MB transfer and storage; subsequent loads use the local cache. |
| **Backup scope** | Bookmarks, notes, history and settings only; excludes `data.AM`, PDFs and the active local-folder mapping. |
| **Device scope** | Per browser/profile; no cloud sync, accounts or multi-user permissions. |
| **Offline scope** | App shell and corpus work offline; YouTube links and remote PDFs require internet. |
| **Browser support** | Best in current Chrome, Edge, Firefox and Safari; older engines may lack lookbehind regex, directory picking, fullscreen or service workers. |
| **Mobile PDFs** | Rendering depends on the mobile browser's built-in PDF support. |
| **Data ownership** | Users control all local data; clearing site data removes it unless exported. |
| **Legal** | MIT-licensed application code; the book collection and PDFs remain subject to their owners' rights. |

---

## ✅ Quality Checklist (implemented)

- [x] Complete offline shell with versioned cache
- [x] Full-corpus search with timing feedback
- [x] 12 one-tap operator chips plus extended forms, with in-app reference and live examples
- [x] Synonyms, English translation and diacritic normalization
- [x] Multi-clause AND/OR logic and whole-word anchors
- [x] Book directory, per-book TOC and book-scoped search
- [x] In-app PDF viewer with fullscreen, new tab and TOC actions
- [x] Local PDF attachment without upload
- [x] Bookmarks with searchable personal notes
- [x] JSON backup/restore with validation
- [x] Three themes, adjustable font size and three font families
- [x] Responsive mobile tab bar and bottom-sheet dialogs
- [x] Print-optimized output and four export formats
- [x] Error banners, toasts, confirmations and empty states
- [x] HTML escaping and literal-mode regex escaping
- [x] Deep-linkable queries via `?q=`
- [x] Custom dataset loading and cache recovery controls
- [x] Plain-Urdu client guide and full technical documentation

---

<div align="center">

### 👨‍💻 Created By

**Yasin Ullah** — Bannu Software Solutions
📱 WhatsApp: **0336-1593533**

*Building innovative educational technology solutions for Pakistan and beyond*

</div>
