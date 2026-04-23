'use strict';

// piperunner/src/runner.js
// NOTE: This file has unresolved merge conflicts.
// Branch HEAD (main): execute() uses async/await + Promise.race for timeout;
//   register() wraps fn via createTransform(name, fn) only.
// Branch feature/priority-handlers: register() accepts options.priority and
//   calls validatePriority(); execute() uses old callback-based pipeline.run().
// The correct resolution uses validatePriority, passes options to pipeline.use(),
//   and keeps the async/await Promise.race timeout approach.

const Pipeline = require('./pipeline');
<<<<<<< HEAD
const { createTransform } = require('./middleware');
=======
const { createTransform, validatePriority } = require('./middleware');
>>>>>>> feature/priority-handlers
const { PipelineTimeoutError } = require('./errors');

class Runner {
  constructor(options = {}) {
    this.pipeline = new Pipeline();
    this.timeout = options.timeout || 5000;
  }

<<<<<<< HEAD
  register(fn, name = 'anonymous') {
    this.pipeline.use(createTransform(name, fn));
    return this;
  }

  async execute(input) {
    const timer = new Promise((_, reject) =>
      setTimeout(() => reject(new PipelineTimeoutError(this.timeout)), this.timeout)
    );
    return Promise.race([this.pipeline.run(input), timer]);
  }
=======
  register(fn, name = 'anonymous', options = {}) {
    validatePriority(options.priority);
    this.pipeline.use(createTransform(name, fn), { priority: options.priority });
    return this;
  }

  execute(input) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new PipelineTimeoutError(this.timeout)),
        this.timeout
      );
      this.pipeline.run(input, (err, result) => {
        clearTimeout(timer);
        if (err) reject(err);
        else resolve(result);
      });
    });
  }
>>>>>>> feature/priority-handlers
}

module.exports = Runner;
