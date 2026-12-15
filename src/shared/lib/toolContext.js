// Shared holder for the id of the tool page being shown, so shared hooks can count a finished job without each tool passing it in.
import { createContext } from 'react';

export const ToolContext = createContext('');
