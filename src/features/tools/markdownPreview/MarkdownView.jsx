// Draws Markdown blocks as safe page elements (built piece by piece, never from raw HTML).
import { isSafeLink } from '../markdownToPdf/markdownInline.js';

// One piece of text with its look: code, italic, bold, then a link around it. Text is always plain text, never HTML.
function Run({ run }) {
  let node = run.text;
  if (run.code) node = <code>{node}</code>;
  if (run.italic) node = <em>{node}</em>;
  if (run.bold) node = <strong>{node}</strong>;
  if (run.href && isSafeLink(run.href)) node = <a href={run.href} target="_blank" rel="noopener noreferrer">{node}</a>;
  return node;
}

function Runs({ runs }) {
  return runs.map((run, i) => <Run key={i} run={run} />);
}

export function MarkdownView({ blocks }) {
  return (
    <div className="md-view">
      {blocks.map((block, i) => {
        if (block.kind === 'heading') {
          const Tag = `h${Math.min(6, block.level + 2)}`;
          return <Tag key={i} className={`md-h${block.level}`}><Runs runs={block.runs} /></Tag>;
        }
        if (block.kind === 'item') return <p key={i} className="md-item" style={{ marginInlineStart: `${block.depth * 1.2}rem` }}><span aria-hidden="true">{block.marker} </span><Runs runs={block.runs} /></p>;
        if (block.kind === 'pre') return <pre key={i}>{block.text}</pre>;
        if (block.kind === 'rule') return <hr key={i} />;
        if (block.kind === 'table') {
          const [head, ...rows] = block.rows;
          return (
            <div key={i} className="md-table"><table>
              <thead><tr>{head.map((c, j) => <th key={j}>{c}</th>)}</tr></thead>
              <tbody>{rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody>
            </table></div>
          );
        }
        return block.quote ? <blockquote key={i}><Runs runs={block.runs} /></blockquote> : <p key={i}><Runs runs={block.runs} /></p>;
      })}
    </div>
  );
}
