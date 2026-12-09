import React, { useId, useState } from 'react';
import { calculateLoan, validateLoan } from './loan.js';
import './style.css';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
const startingValues = { amount: '500000', rate: '10', months: '60' };
const fields = [
  { key: 'amount', label: 'Loan amount', unit: '₹', mode: 'decimal' },
  { key: 'rate', label: 'Annual interest rate', unit: '%', mode: 'decimal' },
  { key: 'months', label: 'Loan tenure', unit: 'months', mode: 'numeric' },
];

export function LoanCalculator() {
  const id = useId();
  const [values, setValues] = useState(startingValues);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(() => calculateLoan(validateLoan(startingValues).loan));

  function submit(event) {
    event.preventDefault();
    const { errors: nextErrors, loan } = validateLoan(values);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      setResult(null);
      event.currentTarget.elements.namedItem(firstError)?.focus();
      return;
    }
    setResult(calculateLoan(loan));
  }

  return (
    <section className="calculator" aria-label="Loan EMI calculator">
      <form onSubmit={submit} noValidate>
        <h2>Loan details</h2>
        {fields.map(({ key, label, unit, mode }) => (
          <div className="field" key={key}>
            <label htmlFor={id + key}>{label}</label>
            <div className="input-wrap">
              <input id={id + key} name={key} inputMode={mode} value={values[key]}
                aria-invalid={Boolean(errors[key])}
                aria-describedby={id + key + '-unit' + (errors[key] ? ' ' + id + key + '-error' : '')}
                onChange={(event) => {
                  setValues({ ...values, [key]: event.target.value });
                  setErrors({ ...errors, [key]: undefined });
                  setResult(null);
                }} />
              <span id={id + key + '-unit'}>{unit}</span>
            </div>
            {errors[key] && <p role="alert" className="error" id={id + key + '-error'}>{errors[key]}</p>}
          </div>
        ))}
        <button type="submit">Calculate EMI <span aria-hidden="true">→</span></button>
      </form>

      <div className="results">
        <h2>Repayment estimate</h2>
        <dl aria-live="polite" aria-atomic="true">
          <div className="primary"><dt>Monthly EMI</dt><dd>{result ? currency.format(result.emi) : '—'}</dd></div>
          <div className="secondary"><dt>Total interest</dt><dd>{result ? currency.format(result.interest) : '—'}</dd></div>
        </dl>
        <p>Based on a fixed annual rate and monthly payments. Excludes lender fees.</p>
      </div>
    </section>
  );
}

