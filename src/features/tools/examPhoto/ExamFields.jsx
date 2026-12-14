// Extra boxes for the exam photo tool: a custom pixel and KB size, and the optional name and date under a photo.
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { TextField } from '../../../shared/ui/TextField.jsx';

export function CustomSize({ value, onChange }) {
  const { t } = useI18n();
  const box = (key) => (
    <TextField key={key} label={t(`exam.custom.${key}`)} type="number" inputMode="numeric" min="0" value={value[key]} onChange={(e) => onChange({ ...value, [key]: e.target.value })} />
  );
  return (
    <div>
      {['w', 'h', 'minKb', 'maxKb'].map(box)}
      <p className="field-hint">{t('exam.custom.hint')}</p>
    </div>
  );
}

export function LabelFields({ value, onChange }) {
  const { t } = useI18n();
  return (
    <div>
      <label className="choice"><input type="checkbox" checked={value.on} onChange={(e) => onChange({ ...value, on: e.target.checked })} /><span>{t('exam.label.on')}</span></label>
      {value.on ? (
        <>
          <TextField label={t('exam.label.name')} value={value.name} maxLength={40} onChange={(e) => onChange({ ...value, name: e.target.value })} />
          <TextField label={t('exam.label.date')} hint={t('exam.label.dateHint')} value={value.date} maxLength={20} onChange={(e) => onChange({ ...value, date: e.target.value })} />
        </>
      ) : null}
    </div>
  );
}
