# EMI Studio

EMI Studio is a responsive loan planning dashboard that estimates monthly loan repayments and shows how the balance changes over the selected tenure.

## Features

- Estimate monthly EMI from loan amount, annual interest rate, and tenure.
- Update loan values with number inputs or sliders.
- Choose a common tenure with the quick selection buttons.
- View principal, total interest, total payable, and the principal/interest split.
- Explore the outstanding balance chart and loan closure details.
- Use the dashboard on desktop, tablet, and mobile screens.

All figures are estimates. A lender's sanctioned EMI, fees, taxes, and rounding may differ.

## Built with

- React 19
- Vite 8
- CSS

## Getting started

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite prints a local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    EmiCalculator.jsx  # Loan inputs, sliders, and tenure presets
    EmiChart.jsx       # Dynamic outstanding balance chart
    EmiResult.jsx      # EMI summary and financial statistics
    Header.jsx         # Brand and page heading
  App.jsx              # Calculator state and EMI calculation
  App.css              # Dashboard layout and responsive styles
  index.css            # Theme and global styles
```

## EMI calculation

The calculator uses the standard fixed-rate EMI formula, where `P` is the principal, `r` is the monthly interest rate, and `n` is the number of monthly installments:

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

For a zero interest rate, the principal is divided evenly across the installments.
