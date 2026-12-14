// Number box for calculators: a text box with the number keypad, so "5,00,000" and "50,000" can be typed.
import { TextField } from '../../../shared/ui/TextField.jsx';

export function AmountField(props) {
  return <TextField inputMode="decimal" autoComplete="off" spellCheck="false" {...props} type="text" />;
}
