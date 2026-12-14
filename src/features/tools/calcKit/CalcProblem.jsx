// Says what stops a calculator: a quiet hint while a box is still empty, a clear error only once something typed is wrong.
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { InputError } from '../../../shared/ui/InputError.jsx';

// problem: { empty, errorKey, vars } from checkInputs or a tool's own check.
export function CalcProblem({ problem }) {
  const { t } = useI18n();
  if (problem.empty) return <p className="field-hint" role="status">{t('calc.fillIn', problem.vars)}</p>;
  return <InputError>{t(problem.errorKey, problem.vars)}</InputError>;
}
