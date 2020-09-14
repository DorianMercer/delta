'use strict';

const { lcsTable } = require('./lcs');

// Diff two sequences into a list of ops: { type: 'eq'|'del'|'ins', value, ai, bi }.
// Walks the LCS table, preferring deletions when the table ties (stable output).
function diff(a, b) {
  const dp = lcsTable(a, b);
  const ops = [];
  let i = 0;
  let j = 0;
  const n = a.length;
  const m = b.length;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      ops.push({ type: 'eq', value: a[i], ai: i, bi: j });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ type: 'del', value: a[i], ai: i });
      i += 1;
    } else {
      ops.push({ type: 'ins', value: b[j], bi: j });
      j += 1;
    }
  }
  while (i < n) ops.push({ type: 'del', value: a[i], ai: i++ });
  while (j < m) ops.push({ type: 'ins', value: b[j], bi: j++ });
  return ops;
}

// Line-level diff of two documents.
function lineDiff(textA, textB) {
  return diff(textA.split('\n'), textB.split('\n'));
}

// Word-level diff of two strings (splits on whitespace, keeping the words).
function wordDiff(a, b) {
  return diff(a.split(/(\s+)/).filter(Boolean), b.split(/(\s+)/).filter(Boolean));
}

module.exports = { diff, lineDiff, wordDiff };
