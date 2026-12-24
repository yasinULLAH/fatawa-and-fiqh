#!/usr/bin/env node
'use strict';

/**
 * Converts the raw youtubeFatwaVidoes.AM scrape (HTML-escaped anchor lines)
 * into youtube_fatwa_videos.js, the normalized dataset the app loads.
 *
 * Usage: node build/scripts/build-youtube-dataset.js
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..');
const SRC = path.join(repoRoot, 'youtubeFatwaVidoes.AM');
const OUT = path.join(repoRoot, 'youtube_fatwa_videos.js');

const URDU_RE = /[\u0600-\u06FF]/;
const isUrdu = (s) => URDU_RE.test(s);
const isLatin = (s) => /[A-Za-z]/.test(s) && !URDU_RE.test(s);
const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();

function decodeEntities(input) {
  let s = String(input || '');
  for (let pass = 0; pass < 3; pass++) {
    const before = s;
    s = s
      .replace(/&#x27;/gi, "'")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&');
    if (s === before) break;
  }
  return s;
}

function stripNoise(s) {
  return clean(
    s
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, ' ')
      .replace(/#[^\s#]+/g, ' ')
      .replace(/https?:\/\/\S+/gi, ' ')
      .replace(/^[\s"'“”«»\-–—:،.]+|[\s"'“”«»\-–—:،.|]+$/g, '')
  );
}

const CHANNELS = [
  ['Ask Mufti Tariq Masood', /^ask\s*mufti\s*tariq\s*masood/i],
  ['Mufti Tariq Masood Speeches', /^mufti\s*tariq\s*masood\s*speeches/i],
  ['Mufti Tariq Masood', /^mufti\s*tariq\s*masood/i],
  ['JTR Masail Online', /^jtr\s*(?:masail|masayal)\s*online/i],
  ['JTR Media House', /^jtr\s*media\s*house/i],
  ['Jamia-Tur-Rasheed Pakistan', /^(?:from\s*)?jamia[- ]?t[uo]r?[- ]?rasheed/i],
  ['Jamia-Tur-Rasheed Pakistan', /^jamiat?\s*al\s*rashid/i],
  ['Jamia-Tur-Rasheed Pakistan', /^authentic\s*islamic\s*guidance/i],
  ['Solve Your Problems', /^(?:solve|solving|solutions?|solving)\b/i],
  ['AL Mufti Online', /^al\s*mufti(?:\s*online)?/i],
  ['Aap Ke Masail Ka Hal', /^aap\s*(?:ke|kay)\s*masail\s*(?:ka|e)\s*hal/i],
  ['Masail Ka Hal', /^masail\s*(?:ka|e)\s*hal/i],
  ['Darul Iftaa UK', /^darul\s*iftaa?\s*uk/i],
  ['ZamZamAcademy', /^zamzam\s*academy/i],
  ['Mufti Muhammad ibn Adam al-Kawthari', /^mufti\s*muhammad\s*ibn\s*adam/i],
  ['Mufti Abdur-Rahman ibn Yusuf', /^(?:dr\.?\s*)?mufti\s*abdur[- ]?rahman/i],
  ['Dr. Mufti Yasir Nadeem al Wajidi', /^(?:dr\.?\s*)?mufti\s*yasir\s*nadeem/i],
  ['Mufti Muhammad Taqi Usmani', /^mufti\s*muhammad\s*taqi\s*usmani/i],
  ['Live Q&A', /^live\s*(?:q\s*&\s*a|questions)/i],
  ['Masail Session', /^(?:masail|masayal)\s*(?:session|today)$/i],
  ['Masail Session', /^issues?\s*session$/i],
  ['Masail Session', /^thursday'?s?\s*\(?live\s*\)?\s*(?:masail|issues)/i],
  ['Live Q&A', /^لائیو\s*سوال\s*و\s*جواب/],
  ['Solve Your Problems', /^اپنے\s*مسائل\s*کو\s*حل\s*کریں/],
  ['Masail Ka Hal', /^مسائل\s*کا\s*حل$/],
  ['Aap Ke Masail Ka Hal', /^آپ\s*کے\s*مسالہ\s*کا\s*حال/],
  ['Jamia-Tur-Rasheed Pakistan', /^جامعۃ?\s*الرشید\s*کراچی/],
  ['AL Mufti Online', /^مفتی\s*آن\s*لائن$/],
  ['Masail Session', /^مسایل\s*سیشن/]
];

const CHANNEL_PHRASES = [
  'JTR Media House', 'JTR Masail Online', 'Ask Mufti Tariq Masood', 'Solve Your Problems',
  'AL Mufti Online', 'Al Mufti Online', 'ZamZamAcademy', 'Darul Iftaa UK', 'DarulIftaaUK',
  'Authentic Islamic Guidance from Jamia Tur Rasheed', 'Masail Ka Hal', 'Live Q&A',
  'Aap Ke Masail Ka Hal', 'Aap Kay Masail Ka Hal', 'Masail Today'
];

const CHANNEL_PATTERNS = [
  /\b(?:from\s*)?jamia[\s-]*t[uo]r?[\s-]*rasheed(?:\s*,?\s*karachi)?(?:\s*,?\s*pakistan)?/gi,
  /\bjamiat?\s*al\s*rashid(?:\s*,?\s*karachi)?(?:\s*,?\s*pakistan)?/gi
];

const SCHOLARS = [
  [/مفتی\s*طارق\s*مسعود/, 'مفتی طارق مسعود'],
  [/مفتی\s*محمد\s*تقی\s*عثمانی/, 'مفتی محمد تقی عثمانی'],
  [/مفتی\s*محمد\s*حسین\s*خلیل\s*خیل/, 'مفتی محمد حسین خلیل خیل'],
  [/مفتی\s*افتخار\s*احمد/, 'مفتی افتخار احمد'],
  [/مفتی\s*اویس\s*احمد/, 'مفتی اویس احمد'],
  [/مفتی\s*فیصل\s*احمد/, 'مفتی فیصل احمد'],
  [/مفتی\s*اسد\s*اللہ/, 'مفتی اسد اللہ شہباز'],
  [/مفتی\s*عابد\s*شاہ/, 'مفتی عابد شاہ'],
  [/مفتی\s*عمران\s*مجید/, 'مفتی عمران مجید'],
  [/مفتی\s*یاسر\s*ندیم/, 'ڈاکٹر مفتی یاسر ندیم الواجدی'],
  [/مفتی\s*عبد\s*الرحمٰ?ن\s*(?:ابن|بن)\s*یوسف/, 'مفتی عبدالرحمٰن ابن یوسف'],
  [/مفتی\s*محمد\s*ابن\s*آدم/, 'مفتی محمد ابن آدم'],
  [/مفتی\s*محمد\s*طلحہ\s*صدیقی/, 'مولانا محمد طلحہ صدیقی'],
  [/مولانا\s*نعیم\s*شاہد/, 'مولانا نعیم شاہد'],
  [/mufti\s*tariq\s*masood/i, 'مفتی طارق مسعود'],
  [/mufti\s*muhammad\s*taqi\s*usmani/i, 'مفتی محمد تقی عثمانی'],
  [/mufti\s*muhammad\s*hussain\s*khaleel/i, 'مفتی محمد حسین خلیل خیل'],
  [/mufti\s*iftikhar\s*ahmad/i, 'مفتی افتخار احمد'],
  [/mufti\s*owais\s*ahmad/i, 'مفتی اویس احمد'],
  [/mufti\s*faisal\s*ahmad/i, 'مفتی فیصل احمد'],
  [/mufti\s*asad\s*ullah/i, 'مفتی اسد اللہ شہباز'],
  [/mufti\s*abid\s*shah/i, 'مفتی عابد شاہ'],
  [/mufti\s*imran\s*majeed/i, 'مفتی عمران مجید'],
  [/mufti\s*yasir\s*nadeem/i, 'ڈاکٹر مفتی یاسر ندیم الواجدی'],
  [/mufti\s*abdur[- ]?rahman/i, 'مفتی عبدالرحمٰن ابن یوسف'],
  [/mufti\s*muhammad\s*ibn\s*adam/i, 'مفتی محمد ابن آدم']
];

const GENERIC = [
  /^(?:short\s*clip|شارٹ\s*کلپ)$/i,
  /^(?:live\s*q\s*&\s*a|لائیو\s*سوال\s*و\s*جواب)$/i,
  /^\d{1,4}$/,
  /^[.\-…]+$/,
  /^(?:episode|ep|part)\s*(?:no\.?)?\s*\d+$/i,
  /^\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}$/,
  /^(?:live\s*from|براہ\s*راست)/i,
  /^مفتی\s+.+?\s+سے\s+پوچھیں[.۔]*$/u,
  /^مسائل\s+کا\s+حل$/u,
  /^اپنے\s+مسائل[^.]{0,40}$/u,
  /^اپنے\s+حل/u,
  /^مفتی\s+صاحب\s+سے\s+پوچھیں/u
];

const ENGLISH_WORDS = new Set(('the a an is are was were be been being of to in on at by for with from about into over after before during ' +
  'and or but not no nor so if then than that this these those it its they them their there here ' +
  'what which who whom whose when where why how can could should would will shall may might must do does did ' +
  'have has had you your we our i my me he she his her him us ' +
  'permissible allowed forbidden haram halal sin ruling rule order status ' +
  'prayer praying fast fasting zakat charity marriage divorce husband wife woman women man men children child ' +
  'money business bank insurance inheritance will death funeral grave mosque masjid imam ' +
  'one two three time day night month year people person way thing things any some many much more most other ' +
  'get got give take make made use used using need want keep put say says said tell see look know think').split(/\s+/));

const ROMAN_WORDS = new Set(('ka ki ke ko se mein main hai hain he ho hota hoti kya kyun kaise kaisy kaisay kab kahan ' +
  'aur ya nahi nahin na karna karne karta karti karte kar sakta sakti sakte chahiye zaroori zaruri ' +
  'wala wali walay wale liye lieye ap aap hum tum yeh ye woh wo is us in un kisi kuch koi jab tab ab agar magar lekin ' +
  'par per bhi hi sirf bahut bohat acha achi achha sahi galat gunah sawab namaz namaaz roza rozay zakat zakaat ' +
  'hajj haj umrah qurbani nikah talaq wirasat janaza jannat jahannam allah rasool nabi hadees hadith fatwa masla masail ' +
  'masla maslay halal haram jaiz').split(/\s+/));

function latinKind(s) {
  const words = s.toLowerCase().replace(/[^a-z\s'?]/g, ' ').split(/\s+/).filter(Boolean);
  let en = 0;
  let ro = 0;
  for (const w of words) {
    if (ENGLISH_WORDS.has(w)) en++;
    if (ROMAN_WORDS.has(w)) ro++;
  }
  return en > ro ? 'en' : 'ro';
}

function channelOf(s) {
  const base = clean(s);
  if (!base) return '';
  for (const [name, re] of CHANNELS) if (re.test(base)) return name;
  return '';
}

function stripChannelPhrases(s) {
  let out = s;
  for (const re of CHANNEL_PATTERNS) out = out.replace(re, ' ');
  for (const phrase of CHANNEL_PHRASES) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(?:^|[\\s|,.-])' + escaped + '(?:$|[\\s|,.-])', 'gi');
    out = out.replace(re, ' ');
  }
  return clean(out);
}

function scholarOf(s) {
  for (const [re, name] of SCHOLARS) if (re.test(s)) return name;
  return '';
}

const URDU_NAME_STOP = /^(?:ہے|ہیں|کا|کی|کے|سے|میں|نے|کو|پر|اور|یا|تو|نہیں|کیا|کیسے|کب|کہاں|کیوں|ہو|گیا|گئی|گئے|کرنا|کرنے|کرن|رہا|رہی|فرمایا|فرماتے|نے)$/u;
const LATIN_NAME_STOP = /^(?:the|a|an|is|are|of|to|in|with|and|for|on|at|from|what|can|does|do|how|why|when|where|who|about|after|before|during|speeches|sahib)$/i;

function stripTrailingUrduScholar(s) {
  const words = s.split(/\s+/);
  for (let i = Math.max(0, words.length - 7); i < words.length; i++) {
    const w = words[i].replace(/[،:؛.|]+$/g, '');
    if (w !== 'مفتی' && w !== 'مولانا' && w !== 'ڈاکٹر') continue;
    const tail = words.slice(i).join(' ');
    if (!/^(?:(?:ڈاکٹر|مفتی|مولانا|حضرت|شیخ|الحدیث|جامعۃ|الرشید)\s*)+/u.test(tail)) continue;
    const nameWords = words.slice(i + 1).filter((x) => !/^(?:صاحب|مدظلہ|دامت|برکاتہم|العالیہ|شیخ|الحدیث|حضرت)$/u.test(x.replace(/[،:؛.|]+$/g, '')));
    if (!nameWords.length || nameWords.length > 5) continue;
    if (nameWords.some((x) => URDU_NAME_STOP.test(x.replace(/[،:؛.|]+$/g, '')))) continue;
    return clean(words.slice(0, i).join(' '));
  }
  return s;
}

const LATIN_HONORIFIC = /^(?:sahib|saheb|sahab|sb|ra|rh|damat|barakatuhum)$/i;

function stripTrailingLatinScholar(s) {
  const words = s.split(/\s+/);
  for (let i = Math.max(0, words.length - 8); i < words.length; i++) {
    const w = words[i].replace(/[.,:;|]+$/g, '');
    if (w !== 'Mufti' && w !== 'Dr.' && w !== 'Dr') continue;
    const rest = words
      .slice(i + 1)
      .map((x) => x.replace(/[.,:;|]+$/g, ''))
      .filter((x) => x && !LATIN_HONORIFIC.test(x));
    if (!rest.length || rest.length > 5) continue;
    if (rest.some((x) => !/^[A-Z]/.test(x) || LATIN_NAME_STOP.test(x))) continue;
    return clean(words.slice(0, i).join(' '));
  }
  return s;
}

function stripScholarText(s) {
  return clean(stripTrailingLatinScholar(stripTrailingUrduScholar(s)));
}

function stripClipMarkers(s) {
  return clean(
    s
      .replace(/(?:short\s*clip\s*#?\s*\d{1,5})/gi, ' ')
      .replace(/(?:شارٹ\s*کلپ\s*#?\s*\d{1,5})/gu, ' ')
      .replace(/^\s*#?\s*\d{1,5}\s*[.)\-:]\s+/, ' ')
      .replace(/^#\s*\d{1,5}\s+/, ' ')
  );
}

function splitMixedScript(s) {
  if (!URDU_RE.test(s) || !/[A-Za-z]/.test(s)) return [s];
  const parts = s.match(/[\u0600-\u06FF][\u0600-\u06FF\s،؟۔ًٌٍَُِّْٰـ"'’\-]*|[A-Za-z][A-Za-z\s'’"?!.,:;()\-]*/g) || [];
  const out = parts.map(clean).filter((p) => p.replace(/[^\u0600-\u06FFA-Za-z]/g, '').length >= 6);
  return out.length >= 2 ? out : [s];
}

function normKey(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '');
}

function collectTitles(segments) {
  const urdu = [];
  const roman = [];
  const english = [];
  for (const seg of segments) {
    for (const piece of splitMixedScript(seg)) {
      const s = clean(piece);
      if (!s)
        continue;
      const letters = s.replace(/[^\u0600-\u06FFA-Za-z]/g, '').length;
      if (letters < 5) continue;
      if (isUrdu(s)) {
        if (s.replace(/[^\u0600-\u06FF]/g, '').length >= 4) urdu.push(s);
        continue;
      }
      if (isLatin(s)) {
        if (s.replace(/[^A-Za-z]/g, '').length < 5) continue;
        if (latinKind(s) === 'en') english.push(s);
        else roman.push(s);
      }
    }
  }
  const longest = (arr) => arr.slice().sort((a, b) => b.length - a.length)[0] || '';
  return { urduTitle: longest(urdu), englishTitle: longest(english), romanTitle: longest(roman) };
}

function main() {
const raw = fs.readFileSync(SRC, 'utf8');
const lines = raw.split(/\r?\n/).filter((l) => l.trim());
const records = [];
const problems = [];

for (const line of lines) {
  const decoded = decodeEntities(line).trim();
  const m = decoded.match(/^<a\s+href="([^"]*)"[^>]*>([\s\S]*?)<\/a>$/i);
  if (!m) {
    problems.push(line);
    continue;
  }
  const idm = m[1].match(/(?:youtu\.be\/|[?&]v=)([A-Za-z0-9_-]{11})/);
  if (!idm) {
    problems.push(line);
    continue;
  }
  const id = idm[1];
  const inner = clean(m[2]);

  const tabIdx = inner.indexOf('\t');
  const left = tabIdx === -1 ? inner : inner.slice(0, tabIdx);
  const right = tabIdx === -1 ? '' : inner.slice(tabIdx + 1);

  const rawSegs = [];
  for (const part of [left, right]) {
    for (const piece of part.split('|')) {
      const s = clean(piece);
      if (s) rawSegs.push(s);
    }
  }

  let channel = '';
  let scholar = '';
  const titleSegs = [];
  for (const original of rawSegs) {
    const ch = channelOf(original);
    if (ch && !channel) channel = ch;
    const sc = scholarOf(original) || scholarOf(stripNoise(original));
    if (sc && !scholar) scholar = sc;

    let s = stripNoise(original);
    const chAgain = channelOf(s);
    if (chAgain && !channel) channel = chAgain;
    s = stripChannelPhrases(s);
    if (!s) continue;
    s = stripClipMarkers(s);
    s = stripScholarText(s);
    s = stripScholarText(s);
    s = stripChannelPhrases(s);
    s = clean(s.replace(/^[\s"'“”«»\-–—:،.]+|[\s"'“”«»\-–—:،.]+$/g, ''));
    if (!s) continue;
    if (GENERIC.some((re) => re.test(s))) continue;
    titleSegs.push(s);
  }

  const seen = new Set();
  const uniq = titleSegs.filter((s) => {
    const k = normKey(s);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });

  const picked = collectTitles(uniq);

  if (picked.urduTitle && isLatin(picked.urduTitle)) {
    const parts = splitMixedScript(picked.urduTitle);
    const uPart = parts.find((p) => isUrdu(p));
    const lPart = parts.find((p) => isLatin(p));
    if (uPart) picked.urduTitle = uPart;
    if (lPart && !picked.englishTitle) picked.englishTitle = lPart;
  }

  if (!picked.urduTitle && !picked.romanTitle && !picked.englishTitle) {
    const fallback = clean(stripChannelPhrases(stripClipMarkers(stripNoise(inner))));
    if (fallback && fallback.replace(/[^\u0600-\u06FFA-Za-z0-9]/g, "").length >= 5) {
      if (isUrdu(fallback)) picked.urduTitle = fallback;
      else if (latinKind(fallback) === 'en') picked.englishTitle = fallback;
      else picked.romanTitle = fallback;
    }
  }

  const clipM = inner.match(/(?:short\s*clip|شارٹ\s*کلپ)\s*#?\s*(\d{1,5})/i);
  const clipNo = clipM ? parseInt(clipM[1], 10) : 0;

  const usedKeys = new Set([picked.urduTitle, picked.romanTitle, picked.englishTitle].map(normKey));
  const extras = uniq.filter((s) => !usedKeys.has(normKey(s))).join(' | ');

  const urduLetters = picked.urduTitle.replace(/[^\u0600-\u06FF]/g, '').length;

  if (urduLetters < 4) picked.urduTitle = '';

  records.push({
    id,
    urduTitle: picked.urduTitle,
    romanTitle: picked.romanTitle,
    englishTitle: picked.englishTitle,
    channel,
    scholar,
    clipNo,
    extras,
    inner
  });
}

const channelList = [];
const scholarList = [];
const chIndex = new Map();
const scIndex = new Map();
function ref(map, list, value) {
  if (!value) return -1;
  if (map.has(value)) return map.get(value);
  const idx = list.length;
  list.push(value);
  map.set(value, idx);
  return idx;
}

const items = records.map((r) => [
  r.id,
  r.urduTitle,
  r.romanTitle,
  r.englishTitle,
  ref(chIndex, channelList, r.channel),
  ref(scIndex, scholarList, r.scholar),
  r.clipNo,
  r.extras
]);

const payload = 'window.YOUTUBE_FATWA_VIDEOS = {\n' +
  '"v": 1,\n' +
  '"total": ' + items.length + ',\n' +
  '"channels": ' + JSON.stringify(channelList) + ',\n' +
  '"scholars": ' + JSON.stringify(scholarList) + ',\n' +
  '"items": [\n' + items.map((it) => JSON.stringify(it)).join(',\n') + '\n]\n};\n';

fs.writeFileSync(OUT, payload, 'utf8');

const noTitle = records.filter((r) => !r.urduTitle && !r.englishTitle && !r.romanTitle);
const noUrdu = records.filter((r) => !r.urduTitle);
console.log('lines       :', lines.length);
console.log('parsed      :', records.length);
console.log('problems    :', problems.length);
console.log('no title    :', noTitle.length);
console.log('no urdu     :', noUrdu.length);
console.log('with english:', records.filter((r) => r.englishTitle).length);
console.log('with roman  :', records.filter((r) => r.romanTitle).length);
console.log('channels    :', channelList.length, '| scholars:', scholarList.length);
console.log('output size :', (fs.statSync(OUT).size / (1024 * 1024)).toFixed(2), 'MB ->', path.relative(repoRoot, OUT));
}

if (require.main === module) main();

module.exports = {
  decodeEntities,
  stripNoise,
  stripChannelPhrases,
  stripClipMarkers,
  stripScholarText,
  splitMixedScript,
  channelOf,
  scholarOf,
  collectTitles,
  latinKind
};
