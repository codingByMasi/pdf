// Marriage Biodata Maker screen: personal, family and contact details with an optional photo, then a one-page A4 PDF.
import { useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { DocShell } from '../docKit/DocShell.jsx';
import { useDocStyle } from '../docKit/DocStyle.jsx';
import { tFor } from '../docKit/tFor.js';
import { SECTIONS, blankForm } from './biodataFields.js';
import { biodataPdf } from './biodataPdf.js';
import { PhotoField } from './PhotoField.jsx';

const today = new Date().toISOString().slice(0, 10);
const EXTRA = {
  name: { autoComplete: 'name' },
  phone: { type: 'tel', inputMode: 'tel', autoComplete: 'tel' },
  email: { type: 'email', inputMode: 'email', autoComplete: 'email', spellCheck: 'false' },
  address: { autoComplete: 'street-address' },
};

export default function BiodataMakerTool() {
  const { t } = useI18n();
  const style = useDocStyle();
  const [f, setF] = useState(blankForm);
  const [photo, setPhoto] = useState(null);
  const set = (k) => (e) => setF((was) => ({ ...was, [k]: typeof e === 'string' ? e : e.target.value }));
  const make = async () => {
    const out = await biodataPdf({ ...f, accent: style.accent }, photo, await tFor(style.docLang));
    return { ...out, fileName: 'biodata.pdf' };
  };
  const field = (def) => {
    const label = def.key === 'name' ? t('bio.nameLabel') : t('bio.f.' + def.key);
    const hint = t(`bio.h.${def.key}`) === `bio.h.${def.key}` ? undefined : t(`bio.h.${def.key}`);
    if (def.kind === 'choice') {
      const options = [{ value: '', label: t('bio.leaveOut') }, ...def.options.map((v) => ({ value: v, label: t(`bio.v.${def.key}.${v}`) }))];
      return <ChoiceGroup key={def.key} chips legend={t('bio.f.' + def.key)} value={f[def.key]} onChange={set(def.key)} options={options} />;
    }
    const extra = def.kind === 'date' ? { type: 'date', max: today } : def.kind === 'area' ? { multiline: true, rows: 3 } : {};
    return <TextField key={def.key} label={label} hint={hint} value={f[def.key]} onChange={set(def.key)} maxLength={def.max} {...extra} {...EXTRA[def.key]} />;
  };
  return (
    <DocShell toolId="biodataMaker" make={make} formKey={JSON.stringify([f, photo?.url ?? '', style.docLang, style.accent])} canRun={f.name.trim() !== ''}>
      {style.controls}
      <p className="field-hint">{t('bio.intro')}</p>
      <TextField label={t('bio.heading')} hint={t('bio.headingHint')} value={f.heading} onChange={set('heading')} maxLength={60} />
      <PhotoField photo={photo} onChange={setPhoto} />
      {SECTIONS.map((section) => (
        <section key={section.id} className="bio-section" aria-labelledby={`bio-${section.id}`}>
          <h3 id={`bio-${section.id}`}>{t(`bio.s.${section.id}`)}</h3>
          <div className="form-fields">{section.fields.map(field)}</div>
        </section>
      ))}
    </DocShell>
  );
}
