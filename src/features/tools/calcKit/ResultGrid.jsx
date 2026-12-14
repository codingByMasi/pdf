// Row of result boxes: each has a small label and a big value. A figure is never split over two lines.
export function ResultGrid({ items }) {
  return (
    <dl className="stat-grid" aria-live="polite">
      {items.map((item) => {
        const chars = String(item.value ?? '').length;
        // --chars lets the CSS shrink a long figure to fit its box (see .stat dd in text.css).
        const size = chars > 16 ? ' stat-longer' : chars > 11 ? ' stat-long' : '';
        return <div key={item.label} className="stat"><dt>{item.label}</dt><dd className={`stat-value${size}`} style={{ '--chars': Math.max(chars, 1) }}>{item.value}</dd></div>;
      })}
    </dl>
  );
}
