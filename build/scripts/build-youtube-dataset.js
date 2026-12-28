#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..');
const SRC = path.join(repoRoot, 'youtubeFatwaVidoes.AM');
const OUT = path.join(repoRoot, 'youtube_fatwa_videos.js');

const ARABIC_URDU_RE = /[\u0600-\u06FF]/;
const BENGALI_RE = /[\u0980-\u09FF]/;
const DEVANAGARI_RE = /[\u0900-\u097F]/;
const NON_LATIN_RE = /[\u0600-\u06FF\u0980-\u09FF\u0900-\u097F]/;

const isUrdu = (s) => ARABIC_URDU_RE.test(s);
const isBengali = (s) => BENGALI_RE.test(s);
const isDevanagari = (s) => DEVANAGARI_RE.test(s);
const isLatin = (s) => /[A-Za-z]/.test(s) && !NON_LATIN_RE.test(s);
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
      .replace(/\[\s*صفحہ\s*[\d۰-۹٠-٩]+\s*پر\s*تصویر\s*\]/gu, ' ')
      .replace(/^[\s"'“”«»\-–—:،.]+|[\s"'“”«»\-–—:،.|]+$/g, '')
  );
}

function isGarbledUrdu(s) {
  if (!s) return false;
  if (/(?:ا\s+ب\s+پ\s+ت\s+ٹ|ت\s+ٹ\s+ث\s+ج\s+چ\s+ح)/.test(s)) return true;
  if (/^\s*[\d۰-۹٠-٩]+\s*[.)\-:]?\s*$/.test(s)) return true;
  return false;
}

const CHANNELS = [
  ['Ask Mufti Tariq Masood', /^ask\s*mufti\s*tariq\s*masood/i],
  ['Mufti Tariq Masood Speeches', /^mufti\s*tariq\s*masood\s*speeches/i],
  ['Mufti Tariq Masood', /^mufti\s*tariq\s*masood/i],
  ['Mufti Amjad M Mohammed', /^mufti\s*amjad\s*(?:m\.?\s*)?mohamm?ed/i],
  ['JTR Media House', /^jtr\s*media\s*house/i],
  ['JTR Masail Online', /^jtr\s*(?:masail|masayal)\s*online/i],
  ['Daily Masail 786 (Deoband)', /^daily\s*masail\s*786/i],
  ['Tayyib Qasmi Official (Deoband)', /^tayyib\s*qasmi(?:\s*official)?/i],
  ['AL Mufti Online', /^al\s*mufti(?:\s*online)?/i],
  ['Mufti Faraz Adam', /^mufti\s*faraz\s*adam/i],
  ['Mufti Zarwali Khan Official', /^mufti\s*zarwali\s*khan/i],
  ['Jatrabari Madrasa / Mufti Dilawar (Bengali)', /^jatrabari\s*madrasa/i],
  ['Darul Iftaa UK', /^darul\s*iftaa?\s*uk/i],
  ['Mufti Shuaibullah Khan', /^mufti\s*shuaib\s*ullah\s*khan/i],
  ['ZamZamAcademy', /^zamzam\s*academy/i],
  ['Dr. Mufti Yasir Nadeem al Wajidi', /^(?:dr\.?\s*)?(?:mufti\s*)?yasir\s*nadeem\s*al\s*wajidi/i],
  ['Jamia Islamia Hammadia Kandahar (Pashto)', /^jamia\s*islamia\s*hammadia\s*kandahar/i],
  ['Mufti Ismail Desai (CII Radio)', /^mufti\s*ismail\s*desai/i],
  ['HAMD TV DEOBAND', /^hamd\s*tv\s*deoband/i],
  ['AL - TAZKEER (Mufti Salman Mansoorpuri)', /^al\s*[-–]?\s*tazkeer/i],
  ['Darul Iftaa Mahmudiyyah', /^darul\s*iftaa?\s*mahmudiyyah/i],
  ['Mufti Ikram ul Haq', /^mufti\s*ikram\s*ul\s*haq/i],
  ['Mathabah', /^mathabah/i],
  ['Molana Lal Marjan Sahab', /^molana\s*lal\s*ma?rjan/i],
  ['Jamia Ahsan', /^jamia\s*ahsan/i],
  ['Meezan Al Fiqh', /^meezan\s*al\s*fiqh/i],
  ['Jamia-Tur-Rasheed Pakistan', /^(?:from\s*)?jamia[- ]?t[uo]r?[- ]?rasheed/i],
  ['Jamia-Tur-Rasheed Pakistan', /^jamiat?\s*al\s*rashid/i],
  ['Jamia-Tur-Rasheed Pakistan', /^authentic\s*islamic\s*guidance/i],
  ['Solve Your Problems', /^(?:solve|solving|solutions?)\b/i],
  ['Aap Ke Masail Ka Hal', /^aap?\s*(?:ke|kay|ky)\s*masail\s*(?:ka|e)\s*hal/i],
  ['Masail Ka Hal', /^masail\s*(?:ka|e)\s*hal/i],
  ['Mufti Muhammad ibn Adam al-Kawthari', /^mufti\s*muhammad\s*ibn\s*adam/i],
  ['Mufti Abdur-Rahman ibn Yusuf', /^(?:dr\.?\s*)?mufti\s*abdur[- ]?rahman/i],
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

const CHANNEL_SCHOLAR = {
  'Ask Mufti Tariq Masood': 'مفتی طارق مسعود',
  'Mufti Tariq Masood Speeches': 'مفتی طارق مسعود',
  'Mufti Tariq Masood': 'مفتی طارق مسعود',
  'Mufti Amjad M Mohammed': 'مفتی امجد ایم محمد',
  'Tayyib Qasmi Official (Deoband)': 'مفتی طیب قاسمی',
  'Mufti Faraz Adam': 'مفتی فراز آدم',
  'Mufti Zarwali Khan Official': 'مفتی زرولی خان',
  'Jatrabari Madrasa / Mufti Dilawar (Bengali)': 'مفتی دلاور حسین',
  'Mufti Shuaibullah Khan': 'مفتی شعیب اللہ خان',
  'Dr. Mufti Yasir Nadeem al Wajidi': 'ڈاکٹر مفتی یاسر ندیم الواجدی',
  'Jamia Islamia Hammadia Kandahar (Pashto)': 'مفتی عبدالہادی حماد',
  'Mufti Ismail Desai (CII Radio)': 'مفتی اسماعیل ڈیسائی',
  'AL - TAZKEER (Mufti Salman Mansoorpuri)': 'مفتی سلمان منصورپوری',
  'Mufti Ikram ul Haq': 'مفتی اکرام الحق',
  'Molana Lal Marjan Sahab': 'مولانا لال مرجان',
  'Mufti Muhammad ibn Adam al-Kawthari': 'مفتی محمد ابن آدم',
  'Mufti Abdur-Rahman ibn Yusuf': 'مفتی عبدالرحمٰن ابن یوسف',
  'Mufti Muhammad Taqi Usmani': 'مفتی محمد تقی عثمانی'
};

const CHANNEL_PHRASES = [
  'JTR Media House', 'JTR Masail Online', 'Ask Mufti Tariq Masood', 'Ask MuftiTariqMasood',
  'Mufti Tariq Masood Speeches', 'Solve Your Problems', 'AL Mufti Online', 'Al Mufti Online',
  'ZamZamAcademy', 'Darul Iftaa UK', 'DarulIftaaUK', 'Darul Iftaa Mahmudiyyah',
  'Authentic Islamic Guidance from Jamia Tur Rasheed', 'Masail Ka Hal', 'Live Q&A',
  'Aap Ke Masail Ka Hal', 'Aap Kay Masail Ka Hal', 'Ap ky Masail Ka Hal', 'Masail Today',
  'Daily Masail 786 (Deoband)', 'Daily Masail 786', 'Tayyib Qasmi Official (Deoband)',
  'Tayyib Qasmi Official', 'HAMD TV DEOBAND', 'Mufti Zarwali Khan Official',
  'Mufti Amjad M Mohammed', 'Mufti Faraz Adam', 'Mufti Shuaibullah Khan',
  'Mufti Ismail Desai (CII Radio)', 'AL - TAZKEER (Mufti Salman Mansoorpuri)',
  'Jamia Islamia Hammadia Kandahar (Pashto)', 'Jatrabari Madrasa / Mufti Dilawar (Bengali)',
  'Mufti Ikram ul Haq', 'Meezan Al Fiqh', 'Jamia Ahsan', 'Mathabah'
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
  [/مفتی\s*زرولی\s*خان/, 'مفتی زرولی خان'],
  [/مفتی\s*شعیب\s*اللہ\s*خان/, 'مفتی شعیب اللہ خان'],
  [/مفتی\s*سلمان\s*منصور\s*پوری/, 'مفتی سلمان منصورپوری'],
  [/مفتی\s*عبد\s*الہادی\s*حماد|مفتی\s*حماد/, 'مفتی عبدالہادی حماد'],
  [/مفتی\s*عبد\s*الرحیم/, 'مفتی عبدالرحیم'],
  [/مفتی\s*طیب\s*قاسمی/, 'مفتی طیب قاسمی'],
  [/mufti\s*tariq\s*masood/i, 'مفتی طارق مسعود'],
  [/mufti\s*muhammad\s*taqi\s*usmani/i, 'مفتی محمد تقی عثمانی'],
  [/mufti\s*muhammad\s*hussain\s*khaleel/i, 'مفتی محمد حسین خلیل خیل'],
  [/mufti\s*iftikhar\s*ahmad/i, 'مفتی افتخار احمد'],
  [/mufti\s*owais\s*ahmad/i, 'مفتی اویس احمد'],
  [/mufti\s*faisal\s*ahmad/i, 'مفتی فیصل احمد'],
  [/mufti\s*asad\s*ullah/i, 'مفتی اسد اللہ شہباز'],
  [/mufti\s*abid\s*shah/i, 'مفتی عابد شاہ'],
  [/mufti\s*imran\s*majeed/i, 'مفتی عمران مجید'],
  [/yasir\s*nadeem/i, 'ڈاکٹر مفتی یاسر ندیم الواجدی'],
  [/mufti\s*abdur[- ]?rahman/i, 'مفتی عبدالرحمٰن ابن یوسف'],
  [/mufti\s*muhammad\s*ibn\s*adam/i, 'مفتی محمد ابن آدم'],
  [/mufti\s*amjad\s*(?:m\.?\s*)?mohamm?ed/i, 'مفتی امجد ایم محمد'],
  [/mufti\s*faraz\s*adam/i, 'مفتی فراز آدم'],
  [/mufti\s*zarwali\s*khan/i, 'مفتی زرولی خان'],
  [/mufti\s*shuaib\s*ullah/i, 'مفتی شعیب اللہ خان'],
  [/salman\s*(?:sahab\s*)?mansoorpuri/i, 'مفتی سلمان منصورپوری'],
  [/mufti\s*ismail\s*desai/i, 'مفتی اسماعیل ڈیسائی'],
  [/mufti\s*ikram\s*ul\s*haq/i, 'مفتی اکرام الحق'],
  [/mufti\s*dilawar/i, 'مفتی دلاور حسین'],
  [/tayyib\s*qasmi/i, 'مفتی طیب قاسمی'],
  [/molana\s*lal\s*ma?rjan/i, 'مولانا لال مرجان']
];

const GENERIC = [
  /^(?:short\s*c?lip|شارٹ\s*کلپ)$/i,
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
  /^مفتی\s+صاحب\s+سے\s+پوچھیں/u,
  /^بسم\s*الله\s*الرحمن\s*الرحيم$/u,
  /^السلام\s*عليكم\s*ورحمة\s*الله\s*وبركاته$/u
];

const ENGLISH_WORDS = new Set(('the a an is are was were be been being of to in on at by for with from about into over after before during ' +
  'and or but not no nor so if then than that this these those it its they them their there here ' +
  'what which who whom whose when where why how can could should would will shall may might must do does did ' +
  'have has had you your we our i my me he she his her him us ' +
  'permissible allowed forbidden haram halal sin ruling rule order status ' +
  'prayer praying fast fasting zakat charity marriage divorce husband wife woman women man men children child ' +
  'money business bank insurance inheritance will death funeral grave mosque masjid imam ' +
  'one two three time day night month year people person way thing things any some many much more most other ' +
  'get got give take make made use used using need want keep put say says said tell see look know think ' +
  'islam islamic muslim muslims quran hadith sunnah shariah fiqh should does calculating investment crypto stock stocks').split(/\s+/));

const ROMAN_WORDS = new Set(('ka ki ke ko ky se mein main hai hain he ho hota hoti kya kiya kyun kaise kaisy kaisay kab kahan ' +
  'aur aor ya nahi nahin na karna karne karta karti karte kar sakta sakti sakte sakty chahiye zaroori zaruri ' +
  'wala wali walay wale liye lieye ap aap apny apnay hum tum yeh ye woh wo is us in un kisi kuch koi jab tab ab agar magar lekin ' +
  'par per bhi hi sirf bahut bohat bahot acha achi achha sahi galat gunah sawab namaz namaaz roza rozay zakat zakaat ' +
  'hajj haj umrah qurbani nikah talaq wirasat janaza jannat jahannam allah rasool nabi hadees hadith fatwa masla masail ' +
  'maslay halal haram jaiz jayz kaisa kaisi hukum hukam').split(/\s+/));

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

const LATIN_HONORIFIC = /^(?:sahib|saheb|sahab|sb|ra|rh|damat|barakatuhum|db)$/i;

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
      .replace(/(?:short\s*c?lip\s*#?\s*\d{1,5})/gi, ' ')
      .replace(/(?:شارٹ\s*کلپ\s*#?\s*\d{1,5})/gu, ' ')
      .replace(/^\s*#?\s*\d{1,5}\s*[.)\-:]\s+/, ' ')
      .replace(/^#\s*\d{1,5}\s+/, ' ')
  );
}

function splitMixedScript(s) {
  if (!ARABIC_URDU_RE.test(s) || !/[A-Za-z]/.test(s)) return [s];
  const parts = s.match(/[\u0600-\u06FF][\u0600-\u06FF\s،؟۔ًٌٍَُِّْٰـ"'’\-]*|[A-Za-z][A-Za-z\s'’"?!.,:;()\-]*/g) || [];
  const out = parts.map(clean).filter((p) => p.replace(/[^\u0600-\u06FFA-Za-z]/g, '').length >= 6);
  return out.length >= 2 ? out : [s];
}

function normKey(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9\u0600-\u06FF\u0980-\u09FF\u0900-\u097F]+/g, '');
}

function collectTitles(segments, preferIndic) {
  const urdu = [];
  const roman = [];
  const english = [];
  const indic = [];
  for (const seg of segments) {
    for (const piece of splitMixedScript(seg)) {
      const s = clean(piece.replace(/^\d{2,4}\s+(?=[A-Za-z])/, ''));
      if (!s) continue;
      const letters = s.replace(/[^\u0600-\u06FF\u0980-\u09FF\u0900-\u097FA-Za-z]/g, '').length;
      if (letters < 4) continue;
      if (isBengali(s) || isDevanagari(s)) {
        indic.push(s);
        continue;
      }
      if (isUrdu(s)) {
        if (isGarbledUrdu(s)) continue;
        if (s.replace(/[^\u0600-\u06FF]/g, '').length >= 4) urdu.push(s);
        continue;
      }
      if (isLatin(s)) {
        if (s.replace(/[^A-Za-z]/g, '').length < 4) continue;
        if (latinKind(s) === 'en') english.push(s);
        else roman.push(s);
      }
    }
  }
  const longest = (arr) => arr.slice().sort((a, b) => b.length - a.length)[0] || '';
  return {
    urduTitle: preferIndic ? (longest(indic) || longest(urdu)) : (longest(urdu) || longest(indic)),
    englishTitle: longest(english),
    romanTitle: longest(roman)
  };
}

function parseUrlMeta(url) {
  const idm = url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
  if (!idm) return null;
  const tm = url.match(/[?&](?:t|start)=(\d+)/);
  return { id: idm[1], startSec: tm ? parseInt(tm[1], 10) || 0 : 0 };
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
    const meta = parseUrlMeta(m[1]);
    if (!meta) {
      problems.push(line);
      continue;
    }
    const id = meta.id;
    const startSec = meta.startSec;
    const inner = m[2].trim();

    const tabIdx = inner.indexOf('\t');
    const left = tabIdx === -1 ? inner : inner.slice(0, tabIdx);
    const right = tabIdx === -1 ? '' : inner.slice(tabIdx + 1);

    let channel = '';
    let scholar = '';
    let session = '';
    const leftSegs = left.split('|').map(clean).filter(Boolean);
    const rightSegs = right ? right.split('|').map(clean).filter(Boolean) : [];

    if (rightSegs.length) {
      const rCh = channelOf(rightSegs[0]);
      if (rCh) {
        channel = rCh;
        if (rightSegs.length > 1) {
          session = clean(rightSegs.slice(1).join(' | '));
        }
      }
      const rSc = scholarOf(rightSegs[0]);
      if (rSc) scholar = rSc;
    }

    const titleSourceSegs = channel && rightSegs.length ? leftSegs : leftSegs.concat(rightSegs);
    const titleSegs = [];
    let arabicTitle = '';
    let quadPicked = null;

    if (
      leftSegs.length === 4 &&
      isLatin(leftSegs[0]) &&
      isLatin(leftSegs[1]) &&
      (isUrdu(leftSegs[2]) || isBengali(leftSegs[2]) || isDevanagari(leftSegs[2])) &&
      isUrdu(leftSegs[3])
    ) {
      for (const original of leftSegs) {
        const ch = channelOf(original);
        if (ch && !channel) channel = ch;
        const sc = scholarOf(original) || scholarOf(stripNoise(original));
        if (sc && !scholar) scholar = sc;
      }
      const qRom = clean(stripNoise(leftSegs[0]));
      const qEng = clean(stripNoise(leftSegs[1]));
      const qUr = clean(stripNoise(leftSegs[2]));
      const qAr = clean(stripNoise(leftSegs[3]));
      if (qUr && qAr) {
        quadPicked = {
          romanTitle: qRom,
          englishTitle: qEng,
          urduTitle: qUr,
          arabicTitle: qAr
        };
      }
    }

    if (!quadPicked) {
      for (const original of titleSourceSegs) {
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
    }

    const clipM = inner.match(/(?:short\s*c?lip|شارٹ\s*کلپ)\s*#?\s*(\d{1,5})/i);
    const clipNo = clipM ? parseInt(clipM[1], 10) : 0;

    if (!channel && clipNo > 0) {
      channel = 'Jamia-Tur-Rasheed Pakistan';
    }
    if (!scholar && channel && CHANNEL_SCHOLAR[channel]) {
      scholar = CHANNEL_SCHOLAR[channel];
    }

    const seen = new Set();
    const uniq = titleSegs.filter((s) => {
      const k = normKey(s);
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    const preferIndic = /bengali|deoband/i.test(channel) || uniq.some((s) => isBengali(s));
    const picked = quadPicked
      ? {
          urduTitle: quadPicked.urduTitle,
          englishTitle: quadPicked.englishTitle,
          romanTitle: quadPicked.romanTitle
        }
      : collectTitles(uniq, preferIndic);
    if (quadPicked) {
      arabicTitle = quadPicked.arabicTitle;
    }

    if (picked.urduTitle && isLatin(picked.urduTitle)) {
      const parts = splitMixedScript(picked.urduTitle);
      const uPart = parts.find((p) => isUrdu(p));
      const lPart = parts.find((p) => isLatin(p));
      if (uPart) picked.urduTitle = uPart;
      if (lPart && !picked.englishTitle) picked.englishTitle = lPart;
    }

    if (!picked.urduTitle && !picked.romanTitle && !picked.englishTitle) {
      const fallback = clean(stripChannelPhrases(stripClipMarkers(stripNoise(left || inner))));
      if (fallback && fallback.replace(/[^\u0600-\u06FF\u0980-\u09FF\u0900-\u097FA-Za-z0-9]/g, '').length >= 3) {
        if (isUrdu(fallback) || isBengali(fallback) || isDevanagari(fallback)) picked.urduTitle = fallback;
        else if (latinKind(fallback) === 'en') picked.englishTitle = fallback;
        else picked.romanTitle = fallback;
      }
    }

    const usedKeys = new Set([picked.urduTitle, picked.romanTitle, picked.englishTitle, arabicTitle].map(normKey));
    const extraParts = [];
    if (session && !usedKeys.has(normKey(session))) {
      extraParts.push(session);
      usedKeys.add(normKey(session));
    }
    for (const s of uniq) {
      const k = normKey(s);
      if (k && !usedKeys.has(k)) {
        extraParts.push(s);
        usedKeys.add(k);
      }
    }
    const extras = extraParts.join(' | ');

    const nonLatinLetters = picked.urduTitle.replace(/[^\u0600-\u06FF\u0980-\u09FF\u0900-\u097F]/g, '').length;
    if (nonLatinLetters < 3) picked.urduTitle = '';

    records.push({
      id,
      urduTitle: picked.urduTitle,
      romanTitle: picked.romanTitle,
      englishTitle: picked.englishTitle,
      arabicTitle,
      channel,
      scholar,
      clipNo,
      extras,
      startSec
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

  const items = records.map((r) => {
    const row = [
      r.id,
      r.urduTitle,
      r.romanTitle,
      r.englishTitle,
      ref(chIndex, channelList, r.channel),
      ref(scIndex, scholarList, r.scholar),
      r.clipNo,
      r.extras
    ];
    if (r.arabicTitle) {
      row.push(r.startSec > 0 ? r.startSec : 0);
      row.push(r.arabicTitle);
    } else if (r.startSec > 0) {
      row.push(r.startSec);
    }
    return row;
  });

  const uniqueIds = new Set(records.map((r) => r.id)).size;
  const timestamped = records.filter((r) => r.startSec > 0).length;
  const arabicCount = records.filter((r) => r.arabicTitle).length;

  const payload = 'window.YOUTUBE_FATWA_VIDEOS = {\n' +
    '"v": 3,\n' +
    '"total": ' + items.length + ',\n' +
    '"uniqueVideos": ' + uniqueIds + ',\n' +
    '"timestamped": ' + timestamped + ',\n' +
    '"arabicCount": ' + arabicCount + ',\n' +
    '"channels": ' + JSON.stringify(channelList) + ',\n' +
    '"scholars": ' + JSON.stringify(scholarList) + ',\n' +
    '"items": [\n' + items.map((it) => JSON.stringify(it)).join(',\n') + '\n]\n};\n';

  fs.writeFileSync(OUT, payload, 'utf8');

  const noTitle = records.filter((r) => !r.urduTitle && !r.englishTitle && !r.romanTitle);
  const noChannel = records.filter((r) => !r.channel);
  console.log('lines       :', lines.length);
  console.log('parsed      :', records.length);
  console.log('unique vids :', uniqueIds);
  console.log('timestamped :', timestamped);
  console.log('problems    :', problems.length);
  console.log('no title    :', noTitle.length);
  console.log('no channel  :', noChannel.length);
  console.log('with urdu   :', records.filter((r) => r.urduTitle).length);
  console.log('with arabic :', arabicCount);
  console.log('with english:', records.filter((r) => r.englishTitle).length);
  console.log('with roman  :', records.filter((r) => r.romanTitle).length);
  console.log('channels    :', channelList.length, '| scholars:', scholarList.length);
  console.log('output size :', (fs.statSync(OUT).size / (1024 * 1024)).toFixed(2), 'MB ->', path.relative(repoRoot, OUT));
  console.log('channels    :', channelList);
  console.log('scholars    :', scholarList);
  if (noTitle.length) console.log('noTitle sample:', noTitle.slice(0, 5));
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
  latinKind,
  parseUrlMeta
};
