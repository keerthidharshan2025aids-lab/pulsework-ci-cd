const { add } = require('../src/calculator');

describe('calculator', () => {
  test('adds two positive numbers correctly', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds negative and positive numbers correctly', () => {
    expect(add(-4, 6)).toBe(2);
  });

  test('adds zero correctly', () => {
    expect(add(0, 7)).toBe(7);
  });
});
