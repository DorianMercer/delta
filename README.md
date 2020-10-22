# delta

A small, **dependency-free text-diff engine** with a code-review UI. An LCS-based
line/word diff, unified-diff **hunking**, and similarity stats &mdash; framework-free,
runs in the browser and in Node.

```js
const { lineDiff, unified, similarity } = require('./src');
lineDiff('a\nb\nc', 'a\nx\nc');   // [{type:'eq'...},{type:'del','b'},{type:'ins','x'},{type:'eq'...}]
unified(before, after, 3);          // git-style unified diff text
```

- **LCS diff** &mdash; minimal line & word edit scripts
- **Hunks** &mdash; group changes with configurable context lines
- **Stats** &mdash; added / removed / similarity ratio
- Browser + Node; zero dependencies; unit tested

## Use

```
npm test
node bin/delta.js old.txt new.txt
```

## Screenshots

| Side-by-side | Unified |
|--------------|---------|
| ![split](docs/screenshots/split.png) | ![unified](docs/screenshots/unified.png) |

| Inline word diff | Review summary |
|------------------|----------------|
| ![inline](docs/screenshots/inline.png) | ![review](docs/screenshots/review.png) |
