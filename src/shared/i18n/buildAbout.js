// Turns rows of [tool id, paragraph one, paragraph two] into the about1h/about1p/about2h/about2p keys.
export function buildAbout(rows, heading1, heading2) {
  const out = {};
  for (const [id, p1, p2] of rows) {
    out[`tool.${id}.about1h`] = heading1;
    out[`tool.${id}.about1p`] = p1;
    out[`tool.${id}.about2h`] = heading2;
    out[`tool.${id}.about2p`] = p2;
  }
  return out;
}
