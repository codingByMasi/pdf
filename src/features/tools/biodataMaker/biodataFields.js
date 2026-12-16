// The biodata form as data: which boxes each section has, and how a filled form becomes labelled rows for the PDF.

// kind: text (default) | area (several lines) | date (date picker) | choice (fixed answers) | tel | email.
export const SECTIONS = [
  { id: 'personal', fields: [
    { key: 'name', max: 80 },
    { key: 'dob', kind: 'date' },
    { key: 'birthTime', max: 30 },
    { key: 'birthPlace', max: 80 },
    { key: 'height', max: 30 },
    { key: 'complexion', max: 40 },
    { key: 'religion', max: 40 },
    { key: 'caste', max: 60 },
    { key: 'gotra', max: 40 },
    { key: 'manglik', kind: 'choice', options: ['yes', 'no', 'unsure'] },
    { key: 'education', kind: 'area', max: 160 },
    { key: 'occupation', kind: 'area', max: 160 },
    { key: 'income', max: 60 },
    { key: 'about', kind: 'area', max: 300 },
  ] },
  { id: 'family', fields: [
    { key: 'father', max: 80 },
    { key: 'fatherWork', max: 100 },
    { key: 'mother', max: 80 },
    { key: 'motherWork', max: 100 },
    { key: 'brothers', max: 80 },
    { key: 'sisters', max: 80 },
    { key: 'familyType', kind: 'choice', options: ['joint', 'nuclear'] },
    { key: 'native', max: 80 },
  ] },
  { id: 'contact', fields: [
    { key: 'address', kind: 'area', max: 200 },
    { key: 'phone', kind: 'tel', max: 40 },
    { key: 'email', kind: 'email', max: 80 },
  ] },
];

export const ALL_FIELDS = SECTIONS.flatMap((s) => s.fields);

// A new, empty form.
export const blankForm = () => Object.fromEntries([['heading', ''], ...ALL_FIELDS.map((f) => [f.key, ''])]);

const tidy = (text) => String(text ?? '').split('\n').map((s) => s.trim()).filter(Boolean).join('\n');

// "1996-03-12" becomes "12 March 1996" in the PDF language. Anything else is printed as typed.
export function formatDate(value, t) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? '').trim());
  if (!m) return tidy(value);
  return `${Number(m[3])} ${t(`cal.m.${Number(m[2])}`)} ${m[1]}`;
}

// The text printed for one field, or '' when it was left empty.
export function valueOf(field, data, t) {
  const raw = data[field.key];
  if (field.kind === 'choice') return field.options.includes(raw) ? t(`bio.v.${field.key}.${raw}`) : '';
  if (field.kind === 'date') return formatDate(raw, t);
  return tidy(raw);
}

// Sections with only the filled fields: [{ id, title, rows: [{ key, label, value }] }]. The name is shown on its own, so it is left out here.
export function filledSections(data, t) {
  return SECTIONS.map((s) => ({
    id: s.id,
    title: t(`bio.s.${s.id}`),
    rows: s.fields
      .filter((f) => f.key !== 'name')
      .map((f) => ({ key: f.key, label: t(`bio.f.${f.key}`), value: valueOf(f, data, t) }))
      .filter((r) => r.value),
  })).filter((s) => s.rows.length);
}
