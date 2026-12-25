#!/usr/bin/env node
'use strict';

/**
 * Copies the exact runtime files the app needs into a clean staging folder.
 * Used by the Android (bundled APK), Windows (portable EXE) and PWA builds so
 * every package contains the same complete offline web build.
 *
 * Usage: APP_VERSION=1.2.3 node build/scripts/stage-web.js <destination-folder>
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..');
const destination = path.resolve(process.argv[2] || path.join(repoRoot, 'build', 'staging'));
const appVersion = (process.env.APP_VERSION || 'dev').replace(/^v/, '').trim() || 'dev';

const RUNTIME_FILES = [
  'index.html',
  'help.html',
  'vid.html',
  'sw.js',
  'pwa-register.js',
  'offline.html',
  'manifest.json',
  'manifest.webmanifest',
  'jquery.min.js',
  'localforage.js',
  'fatawa.js',
  'fatawa_eng.js',
  'eng_synonyms.js',
  'eng_ur_db.js',
  'drive_pages_map.js',
  'youtube_fatwa_videos.js',
  'data.AM',
  'favicon.ico',
  'apple-touch-icon.png',
  'icon.png',
  'icon-72.png',
  'icon-96.png',
  'icon-128.png',
  'icon-144.png',
  'icon-152.png',
  'icon-192.png',
  'icon-384.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png'
];

function fail(message) {
  console.error('\nERROR: ' + message + '\n');
  process.exit(1);
}

if (!fs.existsSync(path.join(repoRoot, 'index.html'))) {
  fail('index.html not found. Run this script from the repository root.');
}

const dataFile = path.join(repoRoot, 'data.AM');
if (!fs.existsSync(dataFile)) {
  fail('data.AM not found. The packaged app must bundle the offline index.');
}
const dataSize = fs.statSync(dataFile).size;
if (dataSize < 10 * 1024 * 1024) {
  fail('data.AM looks too small (' + dataSize + ' bytes); expected the full ~61.8 MB bilingual index.');
}

fs.rmSync(destination, { recursive: true, force: true });
fs.mkdirSync(destination, { recursive: true });

let totalBytes = 0;
for (const name of RUNTIME_FILES) {
  const source = path.join(repoRoot, name);
  if (!fs.existsSync(source)) {
    fail('Missing runtime file: ' + name);
  }
  const target = path.join(destination, name);
  if (name === 'sw.js') {
    const swSource = fs.readFileSync(source, 'utf8');
    const versionLine = "const APP_VERSION = '" + appVersion + "';";
    const patched = swSource.replace(
      /const APP_VERSION = '[^']*';/,
      versionLine
    );
    if (patched === swSource && !swSource.includes(versionLine)) {
      fail('Could not version the service worker APP_VERSION in sw.js');
    }
    fs.writeFileSync(target, patched, 'utf8');
  } else {
    fs.copyFileSync(source, target);
  }
  totalBytes += fs.statSync(target).size;
}

console.log(
  'Staged ' +
    RUNTIME_FILES.length +
    ' files (' +
    (totalBytes / (1024 * 1024)).toFixed(1) +
    ' MB, data.AM included, cache pwa-cache-' +
    appVersion +
    ') -> ' +
    path.relative(repoRoot, destination)
);
