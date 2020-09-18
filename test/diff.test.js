'use strict';
const assert = require('assert');
const { diff, lineDiff, wordDiff } = require('../src/diff');
const ops = diff('ABCABBA'.split(''), 'CBABAC'.split(''));
// the edit script must reconstruct b from a
const rebuilt = ops.filter((o) => o.type !== 'del').map((o) => o.value).join('');
assert.strictEqual(rebuilt, 'CBABAC', 'ops rebuild the target');
const original = ops.filter((o) => o.type !== 'ins').map((o) => o.value).join('');
assert.strictEqual(original, 'ABCABBA', 'ops preserve the source');
const ld = lineDiff('a\nb\nc', 'a\nx\nc');
assert.deepStrictEqual(ld.map((o) => o.type), ['eq', 'del', 'ins', 'eq'], 'middle line changed');
const wd = wordDiff('the quick fox', 'the slow fox');
assert.ok(wd.some((o) => o.type === 'del' && o.value === 'quick'));
assert.ok(wd.some((o) => o.type === 'ins' && o.value === 'slow'));
console.log('  diff ok');
