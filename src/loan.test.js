import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateLoan, validateLoan } from './loan.js';

test('calculates the sample EMI and unrounded total interest', () => {
  const { emi, interest } = calculateLoan({ amount: 100000, rate: 12, months: 12 });
  assert.equal(emi.toFixed(2), '8884.88');
  assert.equal(interest.toFixed(2), '6618.55');
});

test('zero interest returns equal installments with no interest', () => {
  assert.deepEqual(calculateLoan({ amount: 1200, rate: 0, months: 12 }), { emi: 100, interest: 0 });
});

test('validates inputs and preserves a valid zero rate', () => {
  assert.deepEqual(validateLoan({ amount: '100000', rate: '0', months: '12' }), {
    errors: {}, loan: { amount: 100000, rate: 0, months: 12 },
  });
  const { errors } = validateLoan({ amount: '-100', rate: '', months: '1.5' });
  assert.deepEqual(Object.keys(errors), ['amount', 'rate', 'months']);
});
