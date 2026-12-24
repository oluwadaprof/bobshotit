import { createRoot } from 'react-dom/client';

import './design-system/theme/theme.css';
import { App } from './app';
import { initMotion } from './lib/motion';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

initMotion();
createRoot(container).render(<App />);
