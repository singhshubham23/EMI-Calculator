const WIDTH = 560;
const HEIGHT = 260;
const PAD = { top: 18, right: 18, bottom: 34, left: 64 };

const formatRupees = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

// Outstanding balance at the end of each year
function buildBalances(principal, annualRate, years, emi) {
  const r = annualRate / 12 / 100;
  const points = [{ year: 0, balance: principal }];

  for (let y = 1; y <= years; y++) {
    const m = y * 12;
    const balance =
      r === 0
        ? principal - emi * m
        : principal * Math.pow(1 + r, m) - (emi * (Math.pow(1 + r, m) - 1)) / r;

    points.push({ year: y, balance: Math.max(0, balance) });
  }

  return points;
}

export default function EmiChart({ loan, result }) {
  const { amount, rate, tenure } = loan;
  const principal = Math.max(amount, 1);
  const points = buildBalances(principal, rate, tenure, result.emi);

  const innerW = WIDTH - PAD.left - PAD.right;
  const innerH = HEIGHT - PAD.top - PAD.bottom;

  const x = (year) => PAD.left + (year / tenure) * innerW;
  const y = (balance) => PAD.top + (1 - balance / principal) * innerH;

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.year).toFixed(1)},${y(p.balance).toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L${x(tenure).toFixed(1)},${y(0).toFixed(1)} L${x(0).toFixed(1)},${y(0).toFixed(1)} Z`;

  const gridLevels = [0, 0.5, 1];
  const tickStep = Math.max(1, Math.ceil(tenure / 5));
  const yearTicks = [];
  for (let yr = 0; yr <= tenure; yr += tickStep) yearTicks.push(yr);
  if (yearTicks.at(-1) !== tenure) yearTicks.push(tenure);

  const yearsToSettle = tenure;
  const interestPaid = result.interest;

  return (
    <section className="panel chart-panel">
      <h2 className="panel-title">Balance over time</h2>
      <p className="panel-sub">How much of the loan remains at the end of each year.</p>

      <svg
        className="chart-svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Outstanding loan balance across the tenure"
      >
        <defs>
          <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f766e" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
          </linearGradient>
        </defs>

        {gridLevels.map((level) => {
          const yy = PAD.top + (1 - level) * innerH;
          return (
            <g key={level}>
              <line
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={yy}
                y2={yy}
                stroke="#e4ddd0"
                strokeDasharray={level === 0 ? '0' : '4 4'}
              />
              <text x={PAD.left - 10} y={yy + 4} textAnchor="end" className="chart-axis">
                {formatRupees(principal * level)}
              </text>
            </g>
          );
        })}

        {yearTicks.map((yr) => (
          <text key={yr} x={x(yr)} y={HEIGHT - 10} textAnchor="middle" className="chart-axis">
            {yr === 0 ? 'Start' : `Yr ${yr}`}
          </text>
        ))}

        <path d={areaPath} fill="url(#balanceFill)" />
        <path d={linePath} fill="none" stroke="#0f766e" strokeWidth="2.5" strokeLinejoin="round" />

        <circle cx={x(tenure)} cy={y(0)} r="5" fill="#b8862f" />
      </svg>

      <div className="chart-caption">
        <span>
          Loan closes in <strong>{yearsToSettle} {yearsToSettle === 1 ? 'year' : 'years'}</strong>
        </span>
        <span>
          Interest paid over the term <strong>{formatRupees(interestPaid)}</strong>
        </span>
      </div>
    </section>
  );
}
