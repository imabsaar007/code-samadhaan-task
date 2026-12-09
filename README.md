# Credit Samadhaan Loan EMI Calculator

A responsive React component that estimates monthly EMI and total interest in INR.

## Run locally

Use Node.js 20 or later.

```sh
npm install
npm run dev
```

Run `npm test` to check the calculation and validation, or `npm run build` for a production build.

## Calculation

The calculator assumes a fixed annual rate and a reducing balance with one repayment per month. It divides the annual percentage rate by 1200 to get the monthly rate. At 0% interest, EMI is the principal divided by the number of months. Total interest is the unrounded EMI times the tenure, less the original principal. The UI rounds displayed results to two decimals. Lender fees are excluded.

Enter ₹1 to ₹100 crore, an annual rate from 0% to 100%, and a tenure of 1 to 600 whole months. Enter amounts without commas. For example, ₹1,00,000 at 12% for 12 months gives ₹8,884.88 monthly EMI and ₹6,618.55 total interest.

The supplied Credit Samadhaan logo is used for this sample. Implementation prepared with AI assistance.
