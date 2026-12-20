'use client';
import { useEffect } from 'react';
import { normalizeSwappedText, normalizeTelHref } from '@/lib/phoneSwap.mjs';

// Repairs the number Google Ads call tracking swaps in for ad visitors
// (see lib/phoneSwap.mjs). Renders nothing; only touches tel: links and text
// that Google has already rewritten, so normal visitors see no change.
function fixAnchor(el) {
  const href = el.getAttribute('href');
  const fixed = normalizeTelHref(href);
  if (fixed) el.setAttribute('href', fixed);
}

function fixTextNode(node) {
  const fixed = normalizeSwappedText(node.data);
  if (fixed !== null) node.data = fixed;
}

function fixTree(root) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    fixTextNode(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  if (root.matches('a[href^="tel:" i]')) fixAnchor(root);
  root.querySelectorAll('a[href^="tel:" i]').forEach(fixAnchor);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.data.includes('+')) fixTextNode(n);
  }
}

export default function PhoneSwapFix() {
  useEffect(() => {
    fixTree(document.body);
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'characterData') fixTextNode(r.target);
        else if (r.type === 'attributes') fixAnchor(r.target);
        else r.addedNodes.forEach(fixTree);
      }
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['href'],
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
