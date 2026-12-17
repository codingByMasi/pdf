// Indian income tax figures for tax year 2026-27 (1 April 2026 to 31 March 2027), each with the official text it comes from.
// Checked on 17 December 2026. Change only this file when a new Finance Act changes a figure.

export const TAX_YEAR = '2026-27';

// New regime (the default): Income-tax Act, 2025, section 202(1) table (incometaxindia.gov.in, section 202).
// The same slabs are listed for AY 2026-27 on incometaxindia.gov.in "Tax rates", and Budget 2026 did not change them.
export const NEW_SLABS = [
  { upTo: 400000, rate: 0 },
  { upTo: 800000, rate: 0.05 },
  { upTo: 1200000, rate: 0.1 },
  { upTo: 1600000, rate: 0.15 },
  { upTo: 2000000, rate: 0.2 },
  { upTo: 2400000, rate: 0.25 },
  { upTo: Infinity, rate: 0.3 },
];

// Old regime: incometaxindia.gov.in "Tax rates" (individual slabs by age). The Finance Act, 2026 (No. 4 of 2026)
// keeps the same untaxed limits: Rs 2,50,000 under 60, Rs 3,00,000 for residents 60 to under 80, Rs 5,00,000 for residents 80 and above.
const OLD_TOP = [{ upTo: 1000000, rate: 0.2 }, { upTo: Infinity, rate: 0.3 }];
export const OLD_SLABS = {
  below60: [{ upTo: 250000, rate: 0 }, { upTo: 500000, rate: 0.05 }, ...OLD_TOP],
  age60to80: [{ upTo: 300000, rate: 0 }, { upTo: 500000, rate: 0.05 }, ...OLD_TOP],
  age80up: [{ upTo: 500000, rate: 0 }, ...OLD_TOP],
};

// Rebate for residents: Income-tax Act, 2025, section 156 (the old section 87A).
// (1) total income up to Rs 5,00,000: rebate of the whole tax, at most Rs 12,500 (old regime).
// (2) total income up to Rs 12,00,000 under section 202(1): at most Rs 60,000; above Rs 12,00,000 the tax is cut so it is
//     never more than the income above Rs 12,00,000 (marginal relief).
export const OLD_REBATE = { limit: 500000, max: 12500 };
export const NEW_REBATE = { limit: 1200000, max: 60000 };

// Standard deduction from salary: Income-tax Act, 2025, section 19, table item 2:
// Rs 75,000 where tax is worked under section 202(1), Rs 50,000 in any other case (never more than the salary).
export const STANDARD_DEDUCTION = { new: 75000, old: 50000 };

// Old regime deduction caps: section 123 (old 80C) Rs 1,50,000; section 124(3) (old 80CCD(1B), own NPS) Rs 50,000;
// section 22(2) (old 24(b)) home loan interest on the home you live in, Rs 2,00,000.
export const CAPS = { sec80c: 150000, nps: 50000, homeLoan: 200000 };

// Surcharge: Finance Act, 2026, section 3 and incometaxindia.gov.in "Tax rates". Rate applies once income is ABOVE `over`.
export const SURCHARGE = {
  new: [{ over: 5000000, rate: 0.1 }, { over: 10000000, rate: 0.15 }, { over: 20000000, rate: 0.25 }],
  old: [{ over: 5000000, rate: 0.1 }, { over: 10000000, rate: 0.15 }, { over: 20000000, rate: 0.25 }, { over: 50000000, rate: 0.37 }],
};

// Health and Education Cess: 4% of tax plus surcharge (Finance Act, 2026, section 3).
export const CESS = 0.04;
