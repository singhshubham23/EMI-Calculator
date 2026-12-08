import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import EmiCalculator from './components/EmiCalculator.jsx';
import EmiResult from './components/EmiResult.jsx';
import EmiChart from './components/EmiChart.jsx';
import './App.css';

// EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
// P = principal, r = monthly rate, n = number of monthly installments
function calculateEmi(principal, annualRate, years) {
  const n = years * 12;
  const r = annualRate / 12 / 100;

  if (principal <= 0 || n <= 0) {
    return { emi: 0, principal: 0, interest: 0, total: 0, principalShare: 0 };
  }

  const emi =
    r === 0
      ? principal / n
      : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  const total = emi * n;

  return {
    emi,
    principal,
    interest: total - principal,
    total,
    principalShare: principal / total,
  };
}

export default function App() {
  const [loan, setLoan] = useState({
    amount: 500000,
    rate: 9.5,
    tenure: 5,
  });

  const result = useMemo(
    () => calculateEmi(loan.amount, loan.rate, loan.tenure),
    [loan]
  );

  return (
    <div className="app">
      <Header />

      <EmiResult result={result} />

      <main className="layout">
        <EmiCalculator values={loan} onChange={setLoan} />
        <EmiChart loan={loan} result={result} />
      </main>

      <aside className="note" aria-label="Credit score information">
        <span className="note-mark" aria-hidden="true">i</span>
        <span>
          <strong>Protect your credit score.</strong> Payment history is the
          biggest factor in your CIBIL score, and one missed EMI can lower it.
          Set up auto-debit before the first instalment.
        </span>
      </aside>

      <footer className="footer">
        All figures are estimates. Your lender's sanctioned EMI, fees and
        taxes may differ.
      </footer>
    </div>
  );
}
