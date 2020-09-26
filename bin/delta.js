#!/usr/bin/env node
'use strict';
const fs = require('fs');
const { unified } = require('../src/format');
const [, , x, y] = process.argv;
if (!x || !y) { console.log('usage: delta <fileA> <fileB>'); process.exit(1); }
process.stdout.write(unified(fs.readFileSync(x, 'utf8'), fs.readFileSync(y, 'utf8')) + '\n');
