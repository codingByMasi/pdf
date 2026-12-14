// English text for the GST, FD and RD, and Simple Interest calculators.
const make = (rows) => Object.fromEntries(Object.entries(rows).flatMap(([id, r]) => Object.entries(r).map(([k, v]) => [`tool.${id}.${k}`, v])));
const privacy = ['Is anything I type sent anywhere?', 'No. The sums are done inside your browser. Nothing you type leaves your device.'];

export const calcText2En = {
  'gst.modeLabel': 'What do you want?', 'gst.add': 'Add GST to a price', 'gst.remove': 'Take GST out of a price',
  'gst.amount': 'Amount (₹)', 'gst.rate': 'GST rate (%)', 'gst.quick': 'Main rates (since 22 Sept 2025)',
  'gst.base': 'Price without GST', 'gst.gst': 'GST amount', 'gst.half': 'CGST or SGST (each half)', 'gst.total': 'Price with GST',
  'gst.bad': 'Please enter an amount and a GST rate.', 'gst.range': 'These numbers are too big. The GST rate can be up to 100%.',
  'gst.note': 'Since 22 September 2025 the main GST rates are 5% and 18%, and 40% for a few items such as pan masala, tobacco and sugary drinks; the old 12% and 28% rates are gone for most goods. A few items have other rates, such as 0% (nil), 0.25% or 3%: type those in the rate box. For sales inside one state, GST is split equally into CGST and SGST. For sales between states it is one IGST of the full amount. This page does not know what your item is, so it uses only the rate you type. Check the right rate on the official GST site.',
  'simple.amount': 'Starting amount (₹)', 'simple.rate': 'Interest per year (%)', 'simple.years': 'Years', 'simple.interest': 'Interest', 'simple.total': 'Total amount',
  'simple.note': 'This is a guide only. Most bank deposits and loans use compound interest, so they will give a different figure. Tax is not counted.', 'simple.bad': 'Please enter an amount, a yearly interest rate and the number of years.', 'simple.range': 'These numbers are too big. Use up to 100 years and 100% interest.',
  'fd.kindLabel': 'Which deposit?', 'fd.fd': 'Fixed deposit (FD)', 'fd.rd': 'Recurring deposit (RD)',
  'fd.amountFd': 'Amount you deposit (₹)', 'fd.amountRd': 'Amount you deposit each month (₹)', 'fd.rate': 'Interest per year (%)', 'fd.years': 'Years',
  'fd.invested': 'Money you put in', 'fd.interest': 'Interest earned', 'fd.maturity': 'Amount at the end',
  'fd.bad': 'Please enter an amount, a yearly interest rate and the number of years.', 'fd.range': 'These numbers are too big. Use up to 50 years and 50% interest.',
  'fd.note': 'This adds interest every 3 months, which most Indian banks do. Your bank may count days a little differently. Tax on the interest, penalties for taking money out early and special rates for senior citizens are not counted. For the exact figure, ask your bank.',
  ...make({
    gstCalc: {
      seoTitle: 'GST Calculator – Add or Remove GST Online', seoDesc: 'Add GST to a price or take it out, with CGST and SGST. New rates 5, 18 and 40 percent, or any rate. Free, no login, nothing leaves your device.',
      name: 'GST Calculator', desc: 'Add GST to a price or take it out, and see the CGST and SGST.',
      step1: 'Choose to add GST or to take it out.', step2: 'Type the amount and pick the GST rate.', step3: 'Read the price, the GST and the CGST and SGST.',
      faq1q: privacy[0], faq1a: privacy[1], faq2q: 'What is CGST and SGST?', faq2a: 'When you sell inside one state, the GST is split in two equal parts: CGST for the central government and SGST for the state. Between states, the full amount is IGST.',
      about1h: 'How GST is added', about1p: 'To add GST, multiply the price by the rate and add it on. 1,000 rupees at 18 percent GST gets 180 rupees GST, so the price with GST is 1,180 rupees.',
      about2h: 'How GST is taken out', about2p: 'If a price already has GST in it, divide it by 1 plus the rate. 1,180 rupees with 18 percent GST included is 1,180 divided by 1.18, which is 1,000 rupees, and the GST is 180 rupees.',
      about3h: 'Check your rate', about3p: 'GST rates depend on the goods or service and can be changed by the government. This calculator uses the rate you type and does not know your item. Use the official rate when you make a bill. Everything is worked out on your device.',
    },
    fdCalc: {
      seoTitle: 'FD and RD Calculator – Maturity Amount', seoDesc: 'Find what a fixed deposit or recurring deposit is worth at the end. Free FD and RD calculator, no login, and nothing you type leaves your device.',
      name: 'FD and RD Calculator', desc: 'Find the maturity amount of a fixed deposit or a recurring deposit.',
      step1: 'Choose fixed deposit or recurring deposit.', step2: 'Type the amount, the yearly interest and the years.', step3: 'Read the interest and the amount at the end.',
      faq1q: privacy[0], faq1a: privacy[1], faq2q: 'Will my bank give exactly this amount?', faq2a: 'It will be close, not always exact. Banks may count days differently and may take tax on the interest. Ask your bank for the final figure.',
      about1h: 'Fixed deposit', about1p: 'In a fixed deposit you put in one amount for a set time. Most Indian banks add interest every 3 months, so the interest earns interest. 1 lakh rupees at 7 percent for 5 years becomes about 1.41 lakh.',
      about2h: 'Recurring deposit', about2p: 'In a recurring deposit you put in the same amount every month. Each month\'s deposit earns interest only for the months it stays in, so the first deposits earn the most. 5,000 rupees a month at 7 percent for 2 years puts in 1.2 lakh and comes to about 1.29 lakh.',
      about3h: 'What is not counted', about3p: 'Tax on interest, penalties for taking money out early and special rates for senior citizens are not counted. Use this to compare options. Your numbers stay on your device.',
    },
    simpleInterestCalc: {
      seoTitle: 'Simple Interest Calculator – Free and Quick', seoDesc: 'Find simple interest and the total amount from the amount, the rate and the years. Free, no login, and nothing you type leaves your device.',
      name: 'Simple Interest Calculator', desc: 'Find simple interest from the amount, the yearly rate and the years.',
      step1: 'Type the starting amount and the yearly interest.', step2: 'Type the number of years.', step3: 'Read the interest and the total.',
      faq1q: privacy[0], faq1a: privacy[1], faq2q: 'What is the difference from compound interest?', faq2a: 'Simple interest is worked on the starting amount only, so it grows by the same amount each year. Compound interest also earns on the interest already added.',
      about1h: 'The simple interest formula', about1p: 'Simple interest is the amount times the rate times the years, divided by 100. For 1 lakh rupees at 8 percent for 5 years the interest is 40,000 rupees and the total is 1.4 lakh.',
      about2h: 'Where it is used', about2p: 'Simple interest is common in school sums, some personal loans between people, and some short loans. Most bank deposits and loans use compound interest instead.',
      about3h: 'Need compound interest?', about3p: 'If interest is added to the amount again and again, use the Compound Interest Calculator on this site. All sums are done on your device and nothing you type is sent anywhere.',
    },
  }),
};
