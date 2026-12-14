// Colour chooser: a colour swatch to pick from plus a text box for hex or rgba, with a small preview and a friendly error.
import { useEffect, useId, useRef, useState } from 'react';
import { useI18n } from '../i18n/useI18n.js';
import { colourToCss, colourToHex, parseColour } from '../lib/parseColour.js';

const sameColour = (x, y, noAlpha) => Boolean(x && y && x.r === y.r && x.g === y.g && x.b === y.b && (noAlpha || x.a === y.a));

// value: the colour text (for example '#ffe4b5' or 'rgba(255, 200, 0, 0.5)'). onChange(text, { r, g, b, a }) runs only for a valid colour.
// noAlpha: see-through is not used here, so the colour is always taken as solid.
export function ColourInput({ label, value, onChange, noAlpha = false, hint }) {
  const { t } = useI18n();
  const id = useId();
  const [draft, setDraft] = useState(value);
  const sent = useRef(value);
  // A new value from outside (for example a tap on the picture) replaces the text, unless it is the same colour.
  useEffect(() => {
    if (value === sent.current) return;
    sent.current = value;
    setDraft((old) => (sameColour(parseColour(old), parseColour(value), noAlpha) ? old : value));
  }, [value, noAlpha]);
  const current = parseColour(value) ?? { r: 255, g: 255, b: 255, a: 1 };
  const shown = noAlpha ? { ...current, a: 1 } : current;
  const bad = draft.trim() !== '' && !parseColour(draft);
  const send = (text, colour) => {
    sent.current = text;
    onChange(text, noAlpha ? { ...colour, a: 1 } : colour);
  };
  const type = (text) => {
    setDraft(text);
    const colour = parseColour(text);
    if (colour) send(text, colour);
  };
  const pick = (hex) => {
    const a = noAlpha ? 1 : current.a;
    const text = a < 1 ? `${hex}${Math.round(a * 255).toString(16).padStart(2, '0')}` : hex;
    setDraft(text);
    send(text, { ...parseColour(hex), a });
  };
  const describedBy = [`${id}-hint`, bad ? `${id}-error` : ''].filter(Boolean).join(' ');
  return (
    <div className="field colour-input">
      <label className="field-label" htmlFor={id}>{label}</label>
      <div className="colour-row">
        <input className="colour-swatch" type="color" value={colourToHex(shown)} onChange={(e) => pick(e.target.value)} aria-label={t('colour.swatch')} />
        <input id={id} className="field-input colour-text" type="text" value={draft} onChange={(e) => type(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck="false" aria-invalid={bad} aria-describedby={describedBy} />
        <span className="colour-preview" aria-hidden="true"><span style={{ background: colourToCss(shown) }} /></span>
      </div>
      {bad ? <p id={`${id}-error`} className="field-error" role="alert">{t('colour.bad')}</p> : null}
      <p id={`${id}-hint`} className="field-hint">{hint ?? t(noAlpha ? 'colour.noAlpha' : 'colour.hint')}</p>
    </div>
  );
}
