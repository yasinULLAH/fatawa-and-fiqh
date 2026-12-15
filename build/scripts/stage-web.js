#!/usr/bin/env node
'use strict';

/**
 * Copies the exact set of runtime files the app needs into a clean staging
 * folder. Used by both the Android (Capacitor) and Windows (Electron) jobs so
 * the packaged apps contain the same, complete, offline web build.
 *
 * Usage: node build/scripts/stage-web.js <destination-folder>
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..');
const destination = path.resolve(process.argv[2] || path.join(repoRoot, 'build', 'staging'));

// Everything the browser app needs at runtime. Keep this list in sync with
// sw.js CORE_ASSETS and the <script>/<link> tags in index.html.
const RUNTIME_FILES = [
  'index.html',
  'help.html',
  'vid.html',
  'sw.js',
  'manifest.json',
  'manifest.webmanifest',
  'jquery.min.js',
  'localforage.js',
  'fatawa.js',
  'fatawa_eng.js',
  'eng_ur_db.js',
  'drive_pages_map.js',
  'data.AM',
  'icon.png',
  'icon-192.png',
  'icon-512.png'
];

function fail(message) {
  console.error('\n❌ ' + message + '\n');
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
  fail('data.AM looks too small (' + dataSize + ' bytes); expected the full ~41.6 MB index.');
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
  fs.copyFileSync(source, target);
  totalBytes += fs.statSync(target).size;
}

console.log(
  '✅ Staged ' +
    RUNTIME_FILES.length +
    ' files (' +
    (totalBytes / (1024 * 1024)).toFixed(1) +
    ' MB, data.AM included) → ' +
    path.relative(repoRoot, destination)
);
