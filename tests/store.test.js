const Store = require('../projects/state-manager/store');

describe('Store', () => {
  const counterReducer = (state = 0, action) => {
    switch (action.type) {
      case 'INCREMENT':
        return state + 1;
      case 'DECREMENT':
        return state - 1;
      default:
        return state;
    }
  };

  test('should initialize with state', () => {
    const store = new Store(counterReducer, 10);
    expect(store.getState()).toBe(10);
  });

  test('should dispatch actions and update state', () => {
    const store = new Store(counterReducer, 0);
    store.dispatch({ type: 'INCREMENT' });
    store.dispatch({ type: 'INCREMENT' });
    expect(store.getState()).toBe(2);
  });

  test('should notify subscribers', () => {
    const store = new Store(counterReducer, 0);
    const mockListener = jest.fn();

    store.subscribe(mockListener);
    store.dispatch({ type: 'INCREMENT' });

    expect(mockListener).toHaveBeenCalledTimes(1);
  });
});
