// Shows rupee amounts with Indian grouping (12,34,567.50), never "-0.00". Falls back to plain numbers if the browser lacks it.
let formatter;
try {
  formatter = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
} catch {
  formatter = null;
}
export const rupees = (n) => {
  const text = formatter ? formatter.format(n) : n.toFixed(2);
  return `₹${/^-0\.00$/.test(text) ? '0.00' : text}`;
};
