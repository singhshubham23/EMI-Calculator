const formatRupees = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export default function EmiResult({ result }) {
  const { emi, principal, interest, total, principalShare } = result;

  const principalPct = (principalShare || 0) * 100;
  const interestPct = 100 - principalPct;

  return (
    <section className="result-section" aria-label="EMI summary">
      <div className="hero">
        <p className="hero-label">Monthly EMI</p>
        <p className="hero-value">
          {formatRupees(emi)}
          <small>/ month</small>
        </p>

        <div className="split" aria-hidden="true">
          <span className="split-principal" style={{ width: `${principalPct}%` }} />
          <span className="split-interest" style={{ width: `${interestPct}%` }} />
        </div>

        <div className="split-legend">
          <span>Principal {principalPct.toFixed(1)}%</span>
          <span>Interest {interestPct.toFixed(1)}%</span>
        </div>
      </div>

      <div className="summary-details panel">
        <div className="stats">
          <div className="stat">
            <span className="stat-label">Principal</span>
            <span className="stat-value">{formatRupees(principal)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Total interest</span>
            <span className="stat-value gold">{formatRupees(interest)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Total payable</span>
            <span className="stat-value">{formatRupees(total)}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
