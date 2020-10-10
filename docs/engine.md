# Engine

- `lcs` longest-common-subsequence table
- `diff` line & word diff (ops: eq/del/ins) driven by the LCS table
- `hunks` group changes with N context lines into unified-diff hunks
- `format` stats, similarity ratio and unified-diff rendering

All pure and unit-tested with `node test/run.js`.
