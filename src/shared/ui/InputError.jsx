// Message for a mistake in what the person typed: a calm heading ("Please check what you typed"), not "Something went wrong".
import { useI18n } from '../i18n/useI18n.js';
import { StatusMessage } from './StatusMessage.jsx';

export function InputError({ children }) {
  const { t } = useI18n();
  return <StatusMessage title={t('error.checkInput')}>{children}</StatusMessage>;
}
