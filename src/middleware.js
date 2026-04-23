'use strict';

// piperunner/src/middleware.js
// NOTE: This file has unresolved merge conflicts.
// Branch HEAD (main): added wrapWithContext() so that all handler functions
//   receive the shared ctx object, and updated createTransform() to work with ctx.
// Branch feature/priority-handlers: added validatePriority() guard used by Runner,
//   but kept createTransform() using the old callback/input signature.
// The correct resolution must export wrapWithContext, validatePriority, and a
//   createTransform() that works with the ctx-based async pipeline.

<<<<<<< HEAD
function wrapWithContext(fn) {
  return async function contextMiddleware(ctx) {
    await fn(ctx);
  };
}

function createTransform(name, transformFn) {
  return wrapWithContext(async (ctx) => {
    ctx.output = await transformFn(ctx.output, ctx.meta);
    ctx.meta.lastTransform = name;
  });
}
=======
function validatePriority(priority) {
  if (priority !== undefined && (typeof priority !== 'number' || !isFinite(priority))) {
    throw new TypeError('Priority must be a finite number');
  }
}

function createTransform(name, transformFn) {
  return function namedTransform(input, next) {
    try {
      transformFn(input);
      next(null);
    } catch (err) {
      next(err);
    }
  };
}
>>>>>>> feature/priority-handlers

module.exports = {
<<<<<<< HEAD
  wrapWithContext,
  createTransform,
=======
  validatePriority,
  createTransform,
>>>>>>> feature/priority-handlers
};
