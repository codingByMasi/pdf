// Page Background screen: pick a soft colour, or type your own (hex or rgba), that is painted behind every page.
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { parseColour } from '../../../shared/lib/parseColour.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { ColourInput } from '../../../shared/ui/ColourInput.jsx';
import SimplePdfTool from '../simple/SimplePdfTool.jsx';
import { BACKGROUNDS } from './addBackground.js';

export default function BackgroundTool({ tool }) {
  const { t } = useI18n();
  const [colour, setColour] = usePref('background.colour', 'cream');
  const [custom, setCustom] = usePref('background.custom', '#ffe4b5');
  const prepare = () => {
    if (colour !== 'custom') return { task: 'background', payload: { name: colour } };
    const typed = parseColour(custom);
    return typed ? { task: 'background', payload: { name: 'custom', custom: typed } } : { error: { key: 'colour.bad' } };
  };
  const options = [...Object.keys(BACKGROUNDS).map((v) => ({ value: v, label: t(`background.${v}`) })), { value: 'custom', label: t('colour.custom') }];
  return (
    <SimplePdfTool tool={tool} prepare={prepare} suffix="-colour">
      <ChoiceGroup chips legend={t('background.colour')} value={colour} onChange={setColour} options={options} />
      {colour === 'custom' ? <ColourInput label={t('colour.label')} value={custom} onChange={setCustom} /> : null}
      <p className="field-hint">{t('background.note')}</p>
    </SimplePdfTool>
  );
}
