import { createRoot } from 'react-dom/client';

import './design-system/theme/theme.css';
import { App } from './app';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

createRoot(container).render(<App />);
