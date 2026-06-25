const EventEmitter = require('../core-concepts/advanced-patterns/event-emitter');

describe('EventEmitter', () => {
  let emitter;

  beforeEach(() => {
    emitter = new EventEmitter();
  });

  test('should register and trigger events', () => {
    const mockCallback = jest.fn();
    emitter.on('test-event', mockCallback);
    emitter.emit('test-event', 'hello', 42);

    expect(mockCallback).toHaveBeenCalledTimes(1);
    expect(mockCallback).toHaveBeenCalledWith('hello', 42);
  });

  test('should allow multiple subscribers', () => {
    const mock1 = jest.fn();
    const mock2 = jest.fn();

    emitter.on('multi', mock1);
    emitter.on('multi', mock2);
    emitter.emit('multi');

    expect(mock1).toHaveBeenCalledTimes(1);
    expect(mock2).toHaveBeenCalledTimes(1);
  });

  test('should unsubscribe correctly', () => {
    const mockCallback = jest.fn();
    const subscription = emitter.on('cancel-event', mockCallback);

    subscription.unsubscribe();
    emitter.emit('cancel-event');

    expect(mockCallback).not.toHaveBeenCalled();
  });
});
