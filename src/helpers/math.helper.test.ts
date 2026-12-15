import { describe, expect, test } from 'vitest';
import { add, multiply, subtract } from './math.helper';

describe('add', () => {
  test('should add tow positives numbers', () => {
    // ! 1. Arrange
    const a = 1;
    const b = 1;

    // ! 2. Act
    const result = add(a, b);

    // ! 3. Assert
    expect(result).toBe(a + b);
  });

  test('should add tow negative numbers', () => {
    // ! 1. Arrange
    const a = -1;
    const b = -1;

    // ! 2. Act
    const result = add(a, b);

    // ! 3. Assert
    expect(result).toBe(a + b);
  });
});

describe('subtract', () => {
  test('should subtract tow positive numbers', () => {
    const a = 2;
    const b = 1;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
  });

  test('should subtract tow negative numbers', () => {
    const a = -2;
    const b = -1;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
  });
});

describe('multipy', () => {
  test('should subtract tow positive numbers', () => {
    const a = 2;
    const b = 1;

    const result = multiply(a, b);

    expect(result).toBe(a * b);
  });

  test('should subtract tow negative numbers', () => {
    const a = -2;
    const b = -1;

    const result = multiply(a, b);

    expect(result).toBe(a * b);
  });
});
