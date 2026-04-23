'use strict';

class PipelineTimeoutError extends Error {
  constructor(ms) {
    super('Pipeline timeout after ' + ms + 'ms');
    this.name = 'PipelineTimeoutError';
    this.code = 'PIPELINE_TIMEOUT';
  }
}

class PipelineHandlerError extends Error {
  constructor(handlerName, cause) {
    super('Handler "' + handlerName + '" threw: ' + cause.message);
    this.name = 'PipelineHandlerError';
    this.handlerName = handlerName;
    this.cause = cause;
  }
}

module.exports = { PipelineTimeoutError, PipelineHandlerError };
