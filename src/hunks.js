'use strict';

// Group a line diff into unified-diff hunks: runs of changes plus `context` equal
// lines around them. Equal gaps larger than 2*context split into separate hunks.
function hunks(ops, context) {
  const ctx = context == null ? 3 : context;
  const changed = ops.map((o) => o.type !== 'eq');
  const groups = [];
  let i = 0;
  while (i < ops.length) {
    if (!changed[i]) { i += 1; continue; }
    let start = i;
    let end = i;
    for (let j = i; j < ops.length; j++) {
      if (changed[j]) {
        end = j;
        // look ahead: if the next change is within 2*ctx, keep the same hunk
        let k = j + 1;
        let gap = 0;
        while (k < ops.length && !changed[k]) { gap += 1; k += 1; }
        if (k < ops.length && gap <= 2 * ctx) { j = k - 1; continue; }
        break;
      }
    }
    groups.push({ start: Math.max(0, start - ctx), end: Math.min(ops.length - 1, end + ctx) });
    i = end + 1;
  }
  return groups.map((g) => ({ start: g.start, ops: ops.slice(g.start, g.end + 1) }));
}

module.exports = { hunks };
