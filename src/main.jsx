import React from 'react';
import { createRoot } from 'react-dom/client';
import { LoanCalculator } from './LoanCalculator.jsx';
import logo from './logo.js';

createRoot(document.getElementById('root')).render(
  <>
    <header><div className="container"><img src={logo} alt="Credit Samadhaan" width="164" height="69" /></div></header>
    <main className="container">
      <h1>Loan EMI <span>Calculator</span></h1>
      <p className="intro">See what you’ll pay each month and how much interest you’ll pay over the life of your loan.</p>
      <LoanCalculator />
    </main>
  </>,
);
