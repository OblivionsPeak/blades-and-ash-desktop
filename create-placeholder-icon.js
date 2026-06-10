#!/usr/bin/env node
// Run once: node create-placeholder-icon.js
// Creates a minimal 1x1 transparent PNG at assets/icon.png
// Replace with a real 512x512 PNG before distributing a packaged build.

const fs = require('fs');
const path = require('path');

// Minimal valid 1x1 transparent PNG (67 bytes), base64-encoded
const PLACEHOLDER_PNG_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

const outPath = path.join(__dirname, 'assets', 'icon.png');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, Buffer.from(PLACEHOLDER_PNG_B64, 'base64'));
console.log('Placeholder icon written to', outPath);
console.log('IMPORTANT: Replace assets/icon.png with a real 512x512 PNG before packaging.');
