// English text for the CGPA to Percentage, SIP and Compound Interest calculators.
const make = (rows) => Object.fromEntries(Object.entries(rows).flatMap(([id, r]) => Object.entries(r).map(([k, v]) => [`tool.${id}.${k}`, v])));
const privacy = ['Is anything I type sent anywhere?', 'No. The sums are done inside your browser. Nothing you type leaves your device.'];

export const calcTextEn = {
  'cgpa.modeLabel': 'What do you want?', 'cgpa.toPercent': 'CGPA to percentage', 'cgpa.toCgpa': 'Percentage to CGPA',
  'cgpa.methodLabel': 'Rule to use', 'cgpa.cbse': 'CBSE (x 9.5)', 'cgpa.ten': 'Simple (x 10)', 'cgpa.mu': 'Mumbai University',
  'cgpa.cgpaField': 'Your CGPA (out of 10)', 'cgpa.percentField': 'Your percentage', 'cgpa.percentResult': 'Percentage', 'cgpa.cgpaResult': 'CGPA',
  'cgpa.badCgpa': 'Please enter a CGPA between 0 and 10.', 'cgpa.badPercent': 'Please enter a percentage between 0 and 100.',
  'cgpa.outOfRange': 'This number does not work with the chosen rule. Try another rule.',
  'cgpa.note': 'Boards and universities each have their own rule. This is a guide only. For forms and admissions, use the rule your own board or university gives.',
  'sip.monthly': 'Monthly investment (₹)', 'sip.rate': 'Expected return per year (%)', 'sip.years': 'Years', 'sip.invested': 'Money you put in', 'sip.gain': 'Estimated gain', 'sip.total': 'Estimated value',
  'sip.bad': 'Please enter a monthly amount, a yearly return and the number of years.', 'sip.range': 'These numbers are too big. Use up to 60 years and 50% return.',
  'sip.note': 'This is an estimate. Real returns change from year to year and are not guaranteed. This is not financial advice.',
  'compound.amount': 'Starting amount (₹)', 'compound.rate': 'Interest per year (%)', 'compound.years': 'Years', 'compound.timesLabel': 'Interest is added', 'compound.yearly': 'Every year', 'compound.half': 'Every 6 months', 'compound.quarter': 'Every 3 months', 'compound.monthly': 'Every month',
  'compound.interest': 'Interest earned', 'compound.total': 'Total amount',
  'compound.note': 'This is a guide only. Banks may round differently and may add interest on different days. Tax is not counted.', 'compound.bad': 'Please enter an amount, a yearly interest rate and the number of years.', 'compound.range': 'These numbers are too big. Use up to 100 years and 100% interest.',
  ...make({
    cgpaCalc: {
      seoTitle: 'CGPA to Percentage Calculator – CBSE and University', seoDesc: 'Change CGPA into percentage, or percentage into CGPA, with the CBSE 9.5 rule or others. Free, no login, nothing you type leaves your device.',
      name: 'CGPA to Percentage Calculator', desc: 'Change your CGPA into a percentage, or a percentage into CGPA.',
      step1: 'Choose CGPA to percentage or the other way.', step2: 'Choose the rule your board or university uses.', step3: 'Type your number and read the answer.',
      faq1q: privacy[0], faq1a: privacy[1], faq2q: 'Which rule should I pick?', faq2a: 'CBSE multiplies the CGPA by 9.5. Many forms accept this. Mumbai University uses 7.1 times CGPA plus 11. If your college or the form gives its own rule, use that one.',
      about1h: 'How CGPA is changed into percentage', about1p: 'A CGPA is a grade average on a scale, usually 10. Applications for jobs, exams and courses often ask for a percentage. The most common rule is the CBSE one: multiply the CGPA by 9.5. For example, 8.4 CGPA is 79.8 percent.',
      about2h: 'Other rules', about2p: 'Some universities use their own formula. Mumbai University uses 7.1 times CGPA plus 11, so 8 CGPA is 67.8 percent. A simple scale of 10 just multiplies by 10. The same CGPA can give different percentages under different rules, so always check which one is asked for.',
      about3h: 'A guide, not an official result', about3p: 'This calculator gives a quick answer and is not an official marksheet. Where a form asks for an official conversion, take it from your school, board or university. The sum is done on your device and nothing you type is stored on this site.',
    },
    sipCalc: {
      seoTitle: 'SIP Calculator – Monthly Investment Returns', seoDesc: 'See what a monthly SIP can grow to over the years. Free SIP calculator, no login, and nothing you type leaves your device.',
      name: 'SIP Calculator', desc: 'See what a monthly investment can grow to at a yearly return.',
      step1: 'Type your monthly amount.', step2: 'Type the yearly return you expect and the years.', step3: 'Read what you put in, the gain and the total.',
      faq1q: privacy[0], faq1a: privacy[1], faq2q: 'Is this the real return I will get?', faq2a: 'No. It is an estimate with a fixed return. Real investments go up and down, and nothing is guaranteed. This is not financial advice.',
      about1h: 'What a SIP calculator shows', about1p: 'A SIP, or systematic investment plan, puts the same amount into an investment every month. This calculator shows how much you put in, how much it could grow, and the total at the end, if it earned the same return every year.',
      about2h: 'How the sum is done', about2p: 'Each monthly amount earns interest every month, and the interest earns interest too. This is called compounding, and it is why starting early and staying long makes a big difference. 5,000 rupees a month at 12 percent for 10 years puts in 6 lakh rupees and comes to about 11.6 lakh.',
      about3h: 'Use it with care', about3p: 'Returns of mutual funds and other investments are not fixed, and fees and taxes are not counted here. Use the answer to compare plans and set goals, not as a promise. Your numbers stay on your device and are never sent anywhere.',
    },
    compoundCalc: {
      seoTitle: 'Compound Interest Calculator – Free and Simple', seoDesc: 'Find the final amount and interest when interest is added again and again. Free, no login, and nothing you type leaves your device.',
      name: 'Compound Interest Calculator', desc: 'Find the total amount when interest is added to the amount again and again.',
      step1: 'Type the starting amount and the yearly interest.', step2: 'Type the years and how often interest is added.', step3: 'Read the interest earned and the total.',
      faq1q: privacy[0], faq1a: privacy[1], faq2q: 'What is the difference from simple interest?', faq2a: 'Simple interest is worked on the starting amount only. Compound interest is worked on the amount plus the interest added so far, so it grows faster.',
      about1h: 'What compound interest is', about1p: 'With compound interest, the interest you earn is added to the amount, and next time you earn interest on the bigger amount. The formula is A = P (1 + r/n) to the power of n times t. P is the starting amount, r the yearly rate, n how often it is added and t the years.',
      about2h: 'Why how often matters', about2p: 'The more often interest is added, the more you earn. 1 lakh rupees at 10 percent for 5 years becomes about 1.61 lakh when added yearly, and a little more when added monthly. Banks tell you how often they add interest, often every 3 months.',
      about3h: 'Good for savings and loans', about3p: 'Use it for fixed deposits, savings and for understanding how a debt can grow. Banks may round differently, and taxes are not counted. Everything is worked out on your device and nothing you type is sent to this site.',
    },
  }),
};
