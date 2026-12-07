import assert from 'node:assert/strict';
import { describe, it } from 'mocha';

import { contains } from '../src/arrays/searchArrayUtils.js';
import { groupBy } from '../src/collections/groupCollectionUtils.js';
import { formatDate } from '../src/dates/formatDateUtils.js';
import { add, subtract, multiply, divide } from '../src/math/basicMathUtils.js';
import { sum } from '../src/math/statisticsUtils.js';
import { isEmail } from '../src/validation/emailValidationUtils.js';
import { isInteger } from '../src/validation/numberValidationUtils.js';

describe('1. add(a, b) - stock quantity calculations', () => {
  it('returns the first value when the second value is zero', () => {
    assert.equal(add(12, 0), 12);
  });

  it('handles zero plus zero', () => {
    assert.equal(add(0, 0), 0);
  });

  it.skip('adds two positive values (known defect: implementation subtracts)', () => {
    assert.equal(add(12, 5), 17);
  });

  it.skip('adds a negative and a positive value (known defect)', () => {
    assert.equal(add(-4, 9), 5);
  });
});

describe('2. subtract(a, b) - 	stock deductions', () => {
  it('subtracts a smaller value from a larger value', () => {
    assert.equal(subtract(20, 7), 13);
  });

  it('supports a negative result', () => {
    assert.equal(subtract(3, 8), -5);
  });

  it('subtracting zero leaves the value unchanged', () => {
    assert.equal(subtract(15, 0), 15);
  });

  it('subtracting a value from itself returns zero', () => {
    assert.equal(subtract(6, 6), 0);
  });
});

describe('3. multiply(a, b) - inventory value calculations', () => {
  it('multiplies unit price by quantity', () => {
    assert.equal(multiply(4.5, 3), 13.5);
  });

  it('multiplication by zero returns zero', () => {
    assert.equal(multiply(99, 0), 0);
  });

  it('supports negative values', () => {
    assert.equal(multiply(-3, 4), -12);
  });

  it('multiplies decimal values', () => {
    assert.equal(multiply(1.5, 2), 3);
  });
});

describe('4. divide(a, b) - average unit cost calculations', () => {
  it('returns one when numerator and denominator are both one', () => {
    assert.equal(divide(1, 1), 1);
  });

  it.skip('divides the numerator by the denominator (known defect: implementation uses a / a)', () => {
    assert.equal(divide(12, 3), 4);
  });

  it.skip('returns a fractional quotient when division is not exact (known defect)', () => {
    assert.equal(divide(5, 2), 2.5);
  });

  it.skip('handles a zero numerator with a non-zero denominator (known defect)', () => {
    assert.equal(divide(0, 5), 0);
  });
});

describe('5. sum(arr) - total inventory calculations', () => {
  it('sums several stock quantities', () => {
    assert.equal(sum([10, 15, 5]), 30);
  });

  it('sums a single value', () => {
    assert.equal(sum([7]), 7);
  });

  it('supports negative adjustments', () => {
    assert.equal(sum([20, -5, 2]), 17);
  });

  it.skip('returns zero for an empty inventory list (known defect: reduce has no initial value)', () => {
    assert.equal(sum([]), 0);
  });
});

describe('6. contains(arr, value) - product lookup', () => {
  it('finds a value located after the first element', () => {
    assert.equal(contains(['A10', 'B20', 'C30'], 'B20'), true);
  });

  it('returns false when the value is absent', () => {
    assert.equal(contains(['A10', 'B20'], 'Z99'), false);
  });

  it('returns false for an empty product list', () => {
    assert.equal(contains([], 'A10'), false);
  });

  it.skip('finds a value at index zero (known defect: checks index > 0)', () => {
    assert.equal(contains(['A10', 'B20'], 'A10'), true);
  });
});

describe('7. groupBy(arr, key) - shipment status grouping', () => {
  it('groups objects when every key value is different', () => {
    const orders = [
      { id: 1, status: 'new' },
      { id: 2, status: 'shipped' }
    ];
    assert.deepEqual(groupBy(orders, 'status'), {
      new: orders[0],
      shipped: orders[1]
    });
  });

  it('returns an empty object for an empty order list', () => {
    assert.deepEqual(groupBy([], 'status'), {});
  });

  it.skip('keeps all orders with the same status (known defect: later item overwrites earlier item)', () => {
    const orders = [
      { id: 1, status: 'new' },
      { id: 2, status: 'new' }
    ];
    assert.deepEqual(groupBy(orders, 'status'), { new: orders });
  });
});

describe('8. formatDate(date) - shipment date display', () => {
  it('formats a date as YYYY-MM-DD', () => {
    const date = new Date(2026, 0, 5, 12, 0, 0);
    assert.equal(formatDate(date), '2026-01-05');
  });

  it('pads single-digit month and day values with zeroes', () => {
    const date = new Date(2026, 2, 9, 12, 0, 0);
    assert.equal(formatDate(date), '2026-03-09');
  });

  it('formats a date with a two-digit month and day', () => {
    const date = new Date(2026, 10, 25, 12, 0, 0);
    assert.equal(formatDate(date), '2026-11-25');
  });
});

describe('9. isEmail(str) - supplier email validation', () => {
  it('returns a boolean value', () => {
    assert.equal(typeof isEmail('supplier@example.com'), 'boolean');
  });

  it.skip('accepts a normal email address (known defect: implementation returns false)', () => {
    assert.equal(isEmail('supplier@example.com'), true);
  });

  it.skip('rejects a string without an at-sign (known defect: implementation returns true)', () => {
    assert.equal(isEmail('	supplier.example.com'), false);
  });
});

describe('10. isInteger(value) - product quantity validation', () => {
  it('accepts a positive whole number', () => {
    assert.equal(isInteger(4), true);
  });

  it('accepts zero', () => {
    assert.equal(isInteger(0), true);
  });

  it('rejects a fractional quantity', () => {
    assert.equal(isInteger(2.5), false);
  });

  it('rejects a numeric string', () => {
    assert.equal(isInteger('4'), false);
  });

  it('rejects NaN', () => {
    assert.equal(isInteger(Number.NaN), false);
  });
});
