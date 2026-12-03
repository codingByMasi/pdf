// Text from pictures screen: photos or a scanned PDF in, the words out as a .txt file you can also copy.
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { config } from '../../../config.js';
import { outputName } from '../../../shared/lib/outputName.js';
import { usePdfJob } from '../../../shared/lib/usePdfJob.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { prepareImage } from '../jpgToPdf/prepareImage.js';
import { ToolWorkspace } from '../ToolWorkspace.jsx';
import { useFileSelection } from '../useFileSelection.js';
import { joinPages, recognizeImages } from './ocrEngine.js';
import { pdfPagesToImages } from './pdfPagesToImages.js';
import { ResultText } from './ResultText.jsx';

export default function OcrTool({ tool }) {
  const { t } = useI18n();
  const selection = useFileSelection(tool);
  const job = usePdfJob();
  const [lang, setLang] = usePref('ocr.lang', 'en');
  const { items } = selection;
  const isPdf = tool.kind === 'pdf';

  function run() {
    job.run(async (onProgress) => {
      let blobs = [];
      let cut = 0;
      if (isPdf) {
        const prepared = await pdfPagesToImages(items[0].file, (p) => onProgress(p * 0.3));
        blobs = prepared.blobs;
        cut = prepared.total - prepared.used;
      } else {
        for (const item of items) {
          const { bytes, type } = await prepareImage(item.file);
          blobs.push(new Blob([bytes], { type: type === 'png' ? 'image/png' : 'image/jpeg' }));
        }
      }
      const base = isPdf ? 30 : 0;
      const texts = await recognizeImages(blobs, lang, (p) => onProgress(base + (p * (100 - base)) / 100));
      const text = joinPages(texts, (n) => t('compare.pageLine', { page: n }));
      if (!text.trim()) throw Object.assign(new Error('no text'), { errorKey: 'ocr.noneFound' });
      return {
        blob: new Blob([text], { type: 'text/plain;charset=utf-8' }),
        fileName: outputName(items[0].file.name, '', 'txt'),
        text,
        noteKey: cut > 0 ? 'ocr.cutNote' : undefined,
        noteVars: { max: config.limits.maxOcrPages, total: cut + config.limits.maxOcrPages },
      };
    });
  }

  return (
    <>
      <ToolWorkspace tool={tool} selection={selection} job={job} reorderable={!isPdf} action={{ labelKey: 'run.ocr', enabled: items.length > 0, onRun: run }}>
        <ChoiceGroup
          legend={t('ocr.langLabel')}
          value={lang}
          onChange={setLang}
          options={[
            { value: 'en', label: t('ocr.langEn') },
            { value: 'hi', label: t('ocr.langHi') },
            { value: 'both', label: t('ocr.langBoth') },
          ]}
        />
        <StatusMessage kind="info">{t('ocr.honest')}</StatusMessage>
      </ToolWorkspace>
      {job.result?.text ? <ResultText text={job.result.text} /> : null}
    </>
  );
}
