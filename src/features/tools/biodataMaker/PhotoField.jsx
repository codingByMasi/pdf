// Optional photo for the biodata: choose a picture, see a small preview, or remove it again.
import { useId, useRef, useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { acceptFor } from '../../../shared/lib/validateFile.js';
import { Button } from '../../../shared/ui/Button.jsx';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { preparePhoto } from './biodataPhoto.js';

// photo: { bytes, type, url } or null. onChange(newPhoto or null).
export function PhotoField({ photo, onChange }) {
  const { t } = useI18n();
  const id = useId();
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const [errorKey, setErrorKey] = useState('');
  const pick = async (file) => {
    if (!file) return;
    setBusy(true);
    setErrorKey('');
    try {
      const next = await preparePhoto(file);
      if (photo) URL.revokeObjectURL(photo.url);
      onChange(next);
    } catch (error) {
      setErrorKey(error.errorKey === 'error.imageBad' || !error.errorKey ? 'bio.photoBad' : error.errorKey);
    } finally {
      setBusy(false);
    }
  };
  const remove = () => {
    if (photo) URL.revokeObjectURL(photo.url);
    onChange(null);
  };
  return (
    <div className="field bio-photo">
      <span className="field-label" id={`${id}-label`}>{t('bio.photo')}</span>
      <p className="field-hint" id={`${id}-hint`}>{t('bio.photoHint')}</p>
      <input ref={input} type="file" accept={acceptFor('image')} className="visually-hidden" aria-labelledby={`${id}-label`} aria-describedby={`${id}-hint`} tabIndex={-1}
        onChange={(e) => { pick(e.target.files?.[0] ?? null); e.target.value = ''; }} />
      {photo ? <img className="bio-photo-preview" src={photo.url} alt={t('bio.photoAlt')} /> : null}
      <div className="file-pick">
        <Button variant="secondary" disabled={busy} onClick={() => input.current?.click()} aria-describedby={`${id}-hint`}>{t(photo ? 'bio.photoChange' : 'bio.photoAdd')}</Button>
        {photo ? <Button variant="secondary" onClick={remove}>{t('bio.photoRemove')}</Button> : null}
      </div>
      {busy ? <p className="field-hint" role="status">{t('bio.photoBusy')}</p> : null}
      {errorKey ? <StatusMessage title={t('error.heading')}>{t(errorKey)}</StatusMessage> : null}
    </div>
  );
}
