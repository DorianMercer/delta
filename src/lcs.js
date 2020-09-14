'use strict';

// Longest-common-subsequence length table for two sequences, filled bottom-up.
// dp[i][j] = LCS length of a[i..] and b[j..]; used to drive a minimal diff.
function lcsTable(a, b) {
  const n = a.length;
  const m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  return dp;
}

function lcsLength(a, b) {
  return lcsTable(a, b)[0][0];
}

module.exports = { lcsTable, lcsLength };
