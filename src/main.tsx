import { createRoot } from 'react-dom/client';
import '../css/tokens.css';
import '../css/base.css';
import '../css/styles.css';
import '../css/components.css';
import '../css/dialog.css';
import '../css/utilities.css';
import '../css/login.css';
import '../css/dashboard.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(<App />);
