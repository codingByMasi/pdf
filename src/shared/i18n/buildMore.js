// Turns rows of [tool id, heading 3, text 3, heading 4, text 4] into the about3h/about3p/about4h/about4p keys.
export function buildMore(rows) {
  const out = {};
  for (const [id, h3, p3, h4, p4] of rows) {
    out[`tool.${id}.about3h`] = h3;
    out[`tool.${id}.about3p`] = p3;
    out[`tool.${id}.about4h`] = h4;
    out[`tool.${id}.about4p`] = p4;
  }
  return out;
}
