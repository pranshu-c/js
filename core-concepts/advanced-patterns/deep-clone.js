/**
 * @fileoverview Recursive Deep Clone utility.
 * Handles nested objects, arrays, and prevents circular reference overflow.
 */

function deepClone(obj, hash = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (hash.has(obj)) {
    return hash.get(obj); // Handle circular references
  }

  const result = Array.isArray(obj) ? [] : {};
  hash.set(obj, result);

  for (const key of Reflect.ownKeys(obj)) {
    result[key] = deepClone(obj[key], hash);
  }

  return result;
}

module.exports = deepClone;
