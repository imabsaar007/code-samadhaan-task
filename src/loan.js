export function validateLoan(values) {
  const rules = {
    amount: [1, 1000000000, false, 'Enter an amount from ₹1 to ₹100 crore.'],
    rate: [0, 100, false, 'Enter an annual rate from 0% to 100%.'],
    months: [1, 600, true, 'Enter a whole number from 1 to 600 months.'],
  };
  const errors = {};
  const loan = {};

  for (const [key, [min, max, whole, message]] of Object.entries(rules)) {
    const raw = values[key].trim();
    const number = Number(raw);
    if (!/^\d+(\.\d+)?$/.test(raw) || !Number.isFinite(number)
      || number < min || number > max || (whole && !Number.isInteger(number))) {
      errors[key] = message;
    } else {
      loan[key] = number;
    }
  }

  return { errors, loan };
}

export function calculateLoan({ amount, rate, months }) {
  const monthlyRate = rate / 1200;
  const growthFactor = -Math.expm1(-months * Math.log1p(monthlyRate));
  const emi = growthFactor === 0
    ? amount / months
    : amount * (monthlyRate / growthFactor);
  const interest = monthlyRate === 0 ? 0 : Math.max(0, emi * months - amount);
  return { emi, interest };
}
