'use strict';

// piperunner test suite
// Run with: node test/pipeline.test.js
// All five tests must print PASS for the merge to be considered correct.

const Runner = require('../src/runner');

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    console.log('PASS:', name);
    passed++;
  } catch (err) {
    console.log('FAIL:', name, '--', err.message);
    failed++;
    process.exitCode = 1;
  }
}

async function main() {
  // Test 1: Handlers execute in priority order (lower number first)
  await test('handlers run in priority order (lower first)', async () => {
    const runner = new Runner();
    const order = [];
    runner.register(async (ctx) => { order.push('B'); }, 'B', { priority: 10 });
    runner.register(async (ctx) => { order.push('A'); }, 'A', { priority: 1 });
    runner.register(async (ctx) => { order.push('C'); }, 'C', { priority: 20 });
    await runner.execute('start');
    if (order.join(',') !== 'A,B,C') {
      throw new Error('Expected order A,B,C but got ' + order.join(','));
    }
  });

  // Test 2: ctx.output is chained through all handlers (shared context object)
  await test('ctx.output is chained through all handlers', async () => {
    const runner = new Runner();
    runner.register(async (ctx) => { ctx.output = ctx.output.toUpperCase(); }, 'upper', { priority: 1 });
    runner.register(async (ctx) => { ctx.output = ctx.output + '!'; }, 'bang', { priority: 2 });
    const result = await runner.execute('hello');
    if (result !== 'HELLO!') {
      throw new Error('Expected "HELLO!" but got "' + result + '"');
    }
  });

  // Test 3: ctx.meta.lastTransform is set by createTransform after each handler runs
  await test('ctx.meta.lastTransform records the last handler name', async () => {
    const runner = new Runner();
    let capturedMeta;
    runner.register(async (ctx) => {
      capturedMeta = ctx.meta;
    }, 'inspector', { priority: 99 });
    runner.register(async (ctx) => { ctx.output = ctx.output + '_done'; }, 'processor', { priority: 1 });
    await runner.execute('data');
    if (!capturedMeta || capturedMeta.lastTransform !== 'inspector') {
      throw new Error(
        'Expected ctx.meta.lastTransform to be "inspector" but got: ' +
        (capturedMeta ? JSON.stringify(capturedMeta) : 'undefined')
      );
    }
  });

  // Test 4: Registering a handler with a non-numeric priority throws a TypeError
  await test('registering with non-numeric priority throws TypeError', async () => {
    const runner = new Runner();
    let threw = false;
    try {
      runner.register(async () => {}, 'bad', { priority: 'high' });
    } catch (err) {
      threw = true;
      if (!(err instanceof TypeError) || !err.message.includes('finite number')) {
        throw new Error('Wrong error thrown: ' + err.message);
      }
    }
    if (!threw) throw new Error('Expected TypeError but nothing was thrown');
  });

  // Test 5: Handlers registered without a priority option default to priority 0
  await test('handlers without priority option default to priority 0', async () => {
    const runner = new Runner();
    const order = [];
    runner.register(async (ctx) => { order.push('explicit'); }, 'explicit', { priority: 5 });
    runner.register(async (ctx) => { order.push('default'); }, 'default');
    await runner.execute('x');
    if (order[0] !== 'default') {
      throw new Error('Handler with default priority (0) should run before priority 5; got order: ' + order.join(','));
    }
  });

  console.log('\n' + passed + ' passed, ' + failed + ' failed');
}

main().catch((err) => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
