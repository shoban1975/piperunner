'use strict';

// piperunner/src/pipeline.js
// NOTE: This file has unresolved merge conflicts.
// Branch HEAD (main): introduced async/await and a shared context object (ctx)
//   so that every handler in the pipeline reads and mutates the SAME ctx instance.
// Branch feature/priority-handlers: introduced per-handler priority numbers
//   so that handlers are sorted by priority (lower number runs first) before execution.
// Both branches modified the handler storage format and the run() method.

class Pipeline {
  constructor() {
    this.handlers = [];
  }

<<<<<<< HEAD
  use(fn) {
    if (typeof fn !== 'function') {
      throw new TypeError('Handler must be a function');
    }
    this.handlers.push({ fn });
    return this;
  }

  async run(input) {
    const ctx = { input, output: input, meta: {} };
    for (const { fn } of this.handlers) {
      await fn(ctx);
    }
    return ctx.output;
  }
=======
  use(fn, options = {}) {
    if (typeof fn !== 'function') {
      throw new TypeError('Handler must be a function');
    }
    const priority = typeof options.priority === 'number' ? options.priority : 0;
    this.handlers.push({ fn, priority });
    return this;
  }

  run(input, callback) {
    const sorted = this.handlers.slice().sort((a, b) => a.priority - b.priority);
    let index = 0;
    const next = (err) => {
      if (err) return callback(err);
      if (index >= sorted.length) return callback(null, input);
      const { fn } = sorted[index++];
      fn(input, next);
    };
    next();
  }
>>>>>>> feature/priority-handlers
}

module.exports = Pipeline;
