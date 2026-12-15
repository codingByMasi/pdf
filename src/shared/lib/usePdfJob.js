// Runs one job (loading, progress, error, result) so every tool handles it the same way, and counts only whether it finished ok.
import { useCallback, useContext, useRef, useState } from 'react';
import { friendlyErrorKey } from './friendlyError.js';
import { ToolContext } from './toolContext.js';
import { trackToolResult } from './toolEvents.js';

const idle = { busy: false, progress: null, errorKey: '', result: null };

export function usePdfJob() {
  const [state, setState] = useState(idle);
  const toolId = useRef('');
  toolId.current = useContext(ToolContext);

  const run = useCallback(async (work) => {
    setState({ ...idle, busy: true });
    try {
      const result = await work((progress) => setState((s) => ({ ...s, progress })));
      setState({ ...idle, result });
      if (result) trackToolResult(toolId.current, 'ok');
    } catch (error) {
      setState({ ...idle, errorKey: error?.errorKey ?? friendlyErrorKey(error) });
      trackToolResult(toolId.current, 'error');
    }
  }, []);

  const reset = useCallback(() => setState((s) => (s.busy ? s : idle)), []);

  return { ...state, run, reset };
}
