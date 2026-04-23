# piperunner

Lightweight async middleware pipeline executor for Node.js event processing.

## Usage

```js
const { Runner } = require('piperunner');

const runner = new Runner({ timeout: 3000 });

runner.register(async (ctx) => {
  ctx.output = ctx.output.trim();
}, 'trim', { priority: 1 });

runner.register(async (ctx) => {
  ctx.output = ctx.output.toUpperCase();
}, 'upper', { priority: 2 });

const result = await runner.execute('  hello world  ');
// result === 'HELLO WORLD'
```

## API

### `new Runner(options?)`

- `options.timeout` (number, default 5000): pipeline timeout in milliseconds.

### `runner.register(fn, name?, options?)`

Register a handler function.

- `fn`: `async (ctx) => void` — receives the shared context object. `ctx.input` is the original input. `ctx.output` starts equal to `ctx.input` and can be mutated by handlers. `ctx.meta` is a plain object for metadata.
- `name` (string, default `'anonymous'`): label for error reporting and `ctx.meta.lastTransform`.
- `options.priority` (number, default `0`): lower numbers run first.

### `runner.execute(input)`

Execute the pipeline. Returns a Promise that resolves to `ctx.output`.

## Tests

```
node test/pipeline.test.js
```

## License

MIT
