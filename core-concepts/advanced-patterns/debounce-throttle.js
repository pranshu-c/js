/**
 * @fileoverview Implementations of debounce and throttle.
 * Critical performance optimization techniques for DOM events.
 */

/**
 * Debounce a function so it only executes after a certain wait time
 * has passed since its last invocation.
 */
function debounce(func, wait) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}

/**
 * Throttle a function so it executes at most once every `limit` milliseconds.
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

module.exports = { debounce, throttle };
