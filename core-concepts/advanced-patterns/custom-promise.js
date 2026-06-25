/**
 * @fileoverview A custom implementation of the JavaScript Promise API.
 * Demonstrates deep understanding of microtasks and the event loop.
 */

const STATE = {
  PENDING: 'pending',
  FULFILLED: 'fulfilled',
  REJECTED: 'rejected',
};

class CustomPromise {
  constructor(executor) {
    this.state = STATE.PENDING;
    this.value = undefined;
    this.handlers = [];

    try {
      executor(this._resolve.bind(this), this._reject.bind(this));
    } catch (error) {
      this._reject(error);
    }
  }

  _resolve(value) {
    this._updateState(STATE.FULFILLED, value);
  }

  _reject(error) {
    this._updateState(STATE.REJECTED, error);
  }

  _updateState(state, value) {
    queueMicrotask(() => {
      if (this.state !== STATE.PENDING) return;
      this.state = state;
      this.value = value;
      this.handlers.forEach(this._executeHandler.bind(this));
    });
  }

  _executeHandler(handler) {
    if (this.state === STATE.PENDING) {
      this.handlers.push(handler);
      return;
    }

    queueMicrotask(() => {
      try {
        const isFulfilled = this.state === STATE.FULFILLED;
        const callback = isFulfilled ? handler.onSuccess : handler.onFail;

        if (!callback) {
          isFulfilled ? handler.resolve(this.value) : handler.reject(this.value);
          return;
        }

        const result = callback(this.value);
        if (result instanceof CustomPromise) {
          result.then(handler.resolve, handler.reject);
        } else {
          handler.resolve(result);
        }
      } catch (error) {
        handler.reject(error);
      }
    });
  }

  then(onSuccess, onFail) {
    return new CustomPromise((resolve, reject) => {
      this._executeHandler({ onSuccess, onFail, resolve, reject });
    });
  }

  catch(onFail) {
    return this.then(null, onFail);
  }
}

module.exports = CustomPromise;
