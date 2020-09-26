'use strict';

const { lineDiff } = require('./diff');
const { hunks } = require('./hunks');

// Additions / deletions / unchanged counts for a diff.
function stats(ops) {
  return ops.reduce((s, o) => {
    if (o.type === 'ins') s.added += 1;
    else if (o.type === 'del') s.removed += 1;
    else s.same += 1;
    return s;
  }, { added: 0, removed: 0, same: 0 });
}

// Similarity ratio (0..1): 2*equal / (total a-lines + total b-lines), the ratio
// used by difflib-style tools.
function similarity(ops) {
  const s = stats(ops);
  const total = s.same * 2 + s.added + s.removed;
  return total ? Math.round((s.same * 2 / total) * 1000) / 1000 : 1;
}

// Render a unified diff (git-style) for two documents.
function unified(textA, textB, context) {
  const ops = lineDiff(textA, textB);
  const out = [];
  for (const h of hunks(ops, context)) {
    let ai = 0;
    let bi = 0;
    for (const o of h.ops) { if (o.type !== 'ins') ai = o.ai; if (o.type !== 'del') bi = o.bi; break; }
    out.push('@@ -' + (ai + 1) + ' +' + (bi + 1) + ' @@');
    for (const o of h.ops) {
      out.push((o.type === 'ins' ? '+' : o.type === 'del' ? '-' : ' ') + o.value);
    }
  }
  return out.join('\n');
}

module.exports = { stats, similarity, unified };
