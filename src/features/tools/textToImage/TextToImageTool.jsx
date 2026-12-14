// Text to Image screen: type or paste text and save it as a PNG picture, on a ready or typed (hex or rgba) background colour.
import { parseColour } from '../../../shared/lib/parseColour.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { ColourInput } from '../../../shared/ui/ColourInput.jsx';
import TextConvertScreen from '../textConvert/TextConvertScreen.jsx';
import { renderTextImage } from './renderTextImage.js';

const WIDTHS = { small: 720, medium: 1080, large: 1600 };

export default function TextToImageTool({ tool }) {
  const { t } = useI18n();
  const [theme, setTheme] = usePref('textimage.theme', 'white');
  const [width, setWidth] = usePref('textimage.width', 'medium');
  const [custom, setCustom] = usePref('textimage.custom', '#ffe4b5');

  const prepare = async (text) => {
    const background = theme === 'custom' ? parseColour(custom) : null;
    const { canvas, cut } = renderTextImage(text, { width: WIDTHS[width], size: Math.round(WIDTHS[width] / 27), theme, background });
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw Object.assign(new Error('too big'), { errorKey: 'error.tooBig' });
    return { result: { blob, fileName: 'text.png', ...(cut ? { noteKey: 'textImage.cut' } : {}) } };
  };

  return (
    <TextConvertScreen tool={tool} prepare={prepare}>
      <ChoiceGroup legend={t('textImage.width')} value={width} onChange={setWidth} options={['small', 'medium', 'large'].map((v) => ({ value: v, label: t(`textImage.${v}`) }))} />
      <ChoiceGroup legend={t('textImage.theme')} value={theme} onChange={setTheme} options={['white', 'dark', 'note', 'custom'].map((v) => ({ value: v, label: t(v === 'custom' ? 'colour.custom' : `textImage.${v}`) }))} />
      {theme === 'custom' ? <ColourInput label={t('colour.label')} value={custom} onChange={setCustom} hint={`${t('colour.hint')} ${t('textImage.autoInk')}`} /> : null}
    </TextConvertScreen>
  );
}
