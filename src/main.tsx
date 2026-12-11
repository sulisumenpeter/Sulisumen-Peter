import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

window.addEventListener(
  'error',
  (event) => {
    const source = event.filename || '';
    if (source.startsWith('chrome-extension://') || source.startsWith('moz-extension://')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

createRoot(document.getElementById('root')!).render(<App />);
