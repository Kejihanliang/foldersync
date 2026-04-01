#!/usr/bin/env node

const { FolderSync } = require('../src/index.js');

const source = process.argv[2];
const target = process.argv[3];

if (!source || !target) {
  console.log('Usage: foldersync <source> <target>');
  process.exit(1);
}

new FolderSync().sync(source, target);
console.log('\n✅ Sync complete!');
