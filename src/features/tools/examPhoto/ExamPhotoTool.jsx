// Exam Photo and Signature screen: pick an exam and a file (photo, signature, thumb, declaration), get a JPG at the right pixels and KB.
import { useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { formatSize } from '../../../shared/lib/formatSize.js';
import { canvasToFile } from '../../../shared/lib/imageIO.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import ImageEditScreen from '../imageKit/ImageEditScreen.jsx';
import { imageResult } from '../imageKit/imageResult.js';
import { CustomSize, LabelFields } from './ExamFields.jsx';
import { drawExam } from './drawExam.js';
import { examPresets, pickSpec, presetById, topBias } from './examPresets.js';
import { fitRange } from './fitRange.js';
import { startChoice } from './startChoice.js';

export default function ExamPhotoTool({ tool }) {
  const { t } = useI18n();
  const first = startChoice();
  const [exam, setExam] = useState(first.exam);
  const [item, setItem] = useState(first.item);
  const [custom, setCustom] = useState({ w: '200', h: '230', minKb: '20', maxKb: '50' });
  const [label, setLabel] = useState({ on: false, name: '', date: '' });
  const spec = pickSpec(exam, item, custom);
  const items = presetById(exam)?.items ?? [];
  const isPhoto = spec && ['photo', 'postcard', 'custom'].includes(spec.id);
  const changeExam = (id) => { setExam(id); setItem(presetById(id)?.items[0].id ?? 'custom'); };

  const run = async ({ file, image, onProgress }) => {
    const text = isPhoto && label.on && (label.name || label.date) ? { name: label.name.trim(), date: label.date.trim() } : null;
    const encode = async (scale, quality) => (await canvasToFile(drawExam(image, Math.round(spec.w * scale), Math.round(spec.h * scale), topBias(spec.id), text), 'jpg', quality)).blob;
    const r = await fitRange(encode, spec.minKb * 1024, spec.maxKb * 1024, spec.grow, onProgress);
    const vars = { size: formatSize(r.blob.size), width: Math.round(spec.w * r.scale), height: Math.round(spec.h * r.scale), min: `${spec.minKb} KB`, max: `${spec.maxKb} KB` };
    const noteKey = r.status === 'ok' ? (r.scale > 1 ? 'exam.grown' : 'exam.met') : `exam.${r.status}`;
    return imageResult(file, `-${spec.id}`, { blob: r.blob, ext: 'jpg' }, { noteKey, noteVars: vars });
  };

  return (
    <ImageEditScreen tool={tool} run={run} canRun={Boolean(spec)}>
      <label className="field-label" htmlFor="exam-pick">{t('exam.which')}</label>
      <select id="exam-pick" className="field-input" value={exam} onChange={(e) => changeExam(e.target.value)}>
        {examPresets.map((p) => <option key={p.id} value={p.id}>{t(`exam.name.${p.id}`)}</option>)}
        <option value="custom">{t('exam.name.custom')}</option>
      </select>
      {exam === 'custom' ? <CustomSize value={custom} onChange={setCustom} /> : (
        <ChoiceGroup legend={t('exam.file')} value={spec?.id} onChange={setItem} options={items.map((i) => ({ value: i.id, label: t('exam.size', { file: t(`exam.item.${i.id}`), w: i.w, h: i.h, min: i.minKb, max: i.maxKb }) }))} />
      )}
      {exam !== 'custom' ? <p className="field-hint">{t(`exam.note.${exam}`)}</p> : null}
      {isPhoto ? <LabelFields value={label} onChange={setLabel} /> : null}
    </ImageEditScreen>
  );
}
