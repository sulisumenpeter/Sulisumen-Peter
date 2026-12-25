import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const EXTENSION_ORIGIN_RE = /(?:chrome|moz|safari-web)-extension:\/\//i;

window.addEventListener(
  'error',
  (event) => {
    const source = event.filename || '';
    const stack = event.error instanceof Error ? event.error.stack || '' : '';
    if (EXTENSION_ORIGIN_RE.test(source) || EXTENSION_ORIGIN_RE.test(stack)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

window.addEventListener(
  'unhandledrejection',
  (event) => {
    const stack = event.reason instanceof Error ? event.reason.stack || '' : '';
    if (EXTENSION_ORIGIN_RE.test(stack)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

const NETLIFY_STICKER_RE = /powered\s+by\s+netlify|deploys?\s+by\s+netlify|netlify-badge|netlify-drawer|netlify-sticker/i;

function isNetlifyStickerElement(el: Element): boolean {
  const idAndClass = `${el.id || ''} ${typeof el.className === 'string' ? el.className : ''}`;
  if (NETLIFY_STICKER_RE.test(idAndClass)) return true;

  if (el.hasAttribute('data-netlify-drawer') || el.hasAttribute('data-netlify-badge')) {
    return true;
  }

  const tag = el.tagName.toLowerCase();
  if (tag === 'iframe') {
    const src = el.getAttribute('src') || '';
    const title = el.getAttribute('title') || '';
    if (/netlify\.com/i.test(src) || /netlify/i.test(title)) return true;
  }

  if (tag === 'a') {
    const href = el.getAttribute('href') || '';
    const label = `${el.getAttribute('aria-label') || ''} ${el.textContent || ''}`;
    if (/netlify\.com/i.test(href) && (/netlify/i.test(label) || /utm_|badge|powered/i.test(href))) {
      return true;
    }
  }

  const text = (el.textContent || '').trim();
  if (text.length > 0 && text.length <= 160 && NETLIFY_STICKER_RE.test(text)) {
    return true;
  }

  const shadowText = (el.shadowRoot?.textContent || '').trim();
  if (shadowText.length > 0 && NETLIFY_STICKER_RE.test(shadowText)) {
    return true;
  }

  return false;
}

function forcefullyHideElement(el: Element): void {
  if (el instanceof HTMLElement) {
    el.style.setProperty('display', 'none', 'important');
    el.style.setProperty('visibility', 'hidden', 'important');
    el.style.setProperty('opacity', '0', 'important');
    el.style.setProperty('pointer-events', 'none', 'important');
  }
  el.setAttribute('aria-hidden', 'true');
  el.remove();
}

function purgeInjectedNetlifyStickers(): void {
  const root = document.getElementById('root');
  if (!document.body) return;

  const candidates = Array.from(document.body.children).filter(
    (child) => child !== root && !root?.contains(child)
  );

  for (const child of candidates) {
    const tag = child.tagName.toLowerCase();
    if (tag === 'script' || tag === 'style' || tag === 'link') continue;

    if (isNetlifyStickerElement(child)) {
      forcefullyHideElement(child);
      continue;
    }
    const nestedMatches = child.querySelectorAll(
      'iframe, a[href*="netlify.com"], [id*="netlify" i], [class*="netlify" i], [data-netlify-drawer], [data-netlify-badge]'
    );
    nestedMatches.forEach((match) => {
      if (match !== root && !root?.contains(match) && isNetlifyStickerElement(match)) {
        forcefullyHideElement(match);
      }
    });
  }
}

purgeInjectedNetlifyStickers();

const netlifyObserver = new MutationObserver((mutations) => {
  const root = document.getElementById('root');
  const hasExternalAddition = mutations.some((mutation) => {
    if (mutation.type !== 'childList' || mutation.addedNodes.length === 0) return false;
    if (root && (mutation.target === root || root.contains(mutation.target))) return false;
    return true;
  });
  if (hasExternalAddition) {
    purgeInjectedNetlifyStickers();
  }
});
netlifyObserver.observe(document.body, { childList: true, subtree: true });

createRoot(document.getElementById('root')!).render(<App />);
