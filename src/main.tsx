import {createRoot} from 'react-dom/client';
import './i18n';
import App from './App.tsx';
import './index.css';
import {initServiceWorker} from './services/pwaService';
import {DEFAULT_AVATAR_URL, handleAvatarImgError} from './utils/imageHd';

initServiceWorker();

// Global safety net: if any <img> fails to load (broken URL, expired CDN, offline, corrupt data URI),
// swap cleanly to the default emblem -> offline inline SVG so broken-image icons / alt-text never appear.
if (typeof window !== 'undefined') {
  window.addEventListener(
    'error',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      if (target.dataset.noGlobalFallback === '1') return;
      handleAvatarImgError({currentTarget: target}, DEFAULT_AVATAR_URL);
    },
    true
  );
}

createRoot(document.getElementById('root')!).render(<App />);
