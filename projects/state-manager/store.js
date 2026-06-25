/**
 * @fileoverview A custom Redux-like state management container.
 * Demonstrates the Observer pattern and functional immutability.
 */

class Store {
  /**
   * @param {Function} reducer - A pure function that returns the next state tree.
   * @param {any} initialState - The initial state of the application.
   */
  constructor(reducer, initialState) {
    this.reducer = reducer;
    this.state = initialState;
    this.listeners = [];
  }

  /**
   * Returns the current state tree.
   * @returns {any} Current state
   */
  getState() {
    return this.state;
  }

  /**
   * Dispatches an action to trigger a state change.
   * @param {Object} action - An object describing the change, must have a 'type' property.
   */
  dispatch(action) {
    if (!action || typeof action.type !== 'string') {
      throw new Error('Actions must be plain objects with a "type" property.');
    }

    this.state = this.reducer(this.state, action);
    this.listeners.forEach((listener) => listener());
  }

  /**
   * Subscribes a listener to state changes.
   * @param {Function} listener
   * @returns {Function} Unsubscribe function
   */
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
}

module.exports = Store;
