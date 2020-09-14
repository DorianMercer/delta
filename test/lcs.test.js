'use strict';
const assert = require('assert');
const { lcsLength } = require('../src/lcs');
assert.strictEqual(lcsLength('ABCBDAB'.split(''), 'BDCAB'.split('')), 4);
assert.strictEqual(lcsLength([], [1, 2]), 0);
assert.strictEqual(lcsLength([1, 2, 3], [1, 2, 3]), 3);
console.log('  lcs ok');
