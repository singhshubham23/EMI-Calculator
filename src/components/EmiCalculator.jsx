const LIMITS = {
  amount: { min: 10000, max: 10000000, step: 10000 },
  rate: { min: 1, max: 30, step: 0.1 },
  tenure: { min: 1, max: 30, step: 1 },
};

const TENURE_PRESETS = [1, 3, 5, 10, 20];

const formatRupees = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

function Field({ id, label, min, max, step, value, onChange, prefix, suffix, hint, children }) {
  const fill = ((value - min) / (max - min)) * 100;

  return (
    <div className="field">
      <div className="field-top">
        <label htmlFor={id} className="field-label">
          {label}
        </label>
        <div className="field-input">
          {prefix && <span>{prefix}</span>}
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            aria-label={label}
          />
          {suffix && <span>{suffix}</span>}
        </div>
      </div>

      <input
        id={id}
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />

      {hint && <p className="field-hint">{hint}</p>}
      {children}
    </div>
  );
}

export default function EmiCalculator({ values, onChange }) {
  const update = (key) => (next) => onChange({ ...values, [key]: next });

  return (
    <section className="panel">
      <h2 className="panel-title">Loan details</h2>
      <p className="panel-sub">Adjust the figures to see your EMI update.</p>

      <Field
        id="amount"
        label="Loan amount"
        prefix="₹"
        {...LIMITS.amount}
        value={values.amount}
        onChange={update('amount')}
        hint={`Selected: ${formatRupees(values.amount)}`}
      />

      <Field
        id="rate"
        label="Interest rate (per year)"
        suffix="%"
        {...LIMITS.rate}
        value={values.rate}
        onChange={update('rate')}
      />

      <Field
        id="tenure"
        label="Loan tenure"
        suffix="years"
        {...LIMITS.tenure}
        value={values.tenure}
        onChange={update('tenure')}
      >
        <fieldset className="chips">
          <legend className="visually-hidden">Quick tenure presets</legend>
          {TENURE_PRESETS.map((years) => (
            <button
              key={years}
              type="button"
              className="chip"
              aria-pressed={values.tenure === years}
              onClick={() => update('tenure')(years)}
            >
              {years} {years === 1 ? 'year' : 'years'}
            </button>
          ))}
        </fieldset>
      </Field>
    </section>
  );
}
