/**
 * @fileoverview A robust Publish/Subscribe (PubSub) event bus implementation.
 * Often asked in senior-level system design and frontend interviews.
 */

class EventEmitter {
  constructor() {
    this.events = {};
  }

  /**
   * Subscribe to an event.
   * @param {string} eventName
   * @param {Function} callback
   * @returns {Object} Object containing an unsubscribe method.
   */
  on(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);

    return {
      unsubscribe: () => {
        this.events[eventName] = this.events[eventName].filter((cb) => cb !== callback);
      },
    };
  }

  /**
   * Emit an event, calling all subscribed callbacks.
   * @param {string} eventName
   * @param {...any} args
   */
  emit(eventName, ...args) {
    const callbacks = this.events[eventName];
    if (callbacks) {
      callbacks.forEach((callback) => {
        try {
          callback(...args);
        } catch (error) {
          console.error(`Error executing callback for event '${eventName}':`, error);
        }
      });
    }
  }
}

module.exports = EventEmitter;
