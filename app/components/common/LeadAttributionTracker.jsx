'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  ATTRIBUTION_COOKIE,
  ATTRIBUTION_MAX_AGE_DAYS,
  decodeTouch,
  encodeTouch,
  isMeaningfulTouch,
  readCookie,
  touchFromUrl,
} from '@/lib/leadAttribution.mjs';

const SESSION_FLAG = 'uc_attr_session';

/**
 * Remembers how the visitor arrived (ad click, Google search, ChatGPT, campaign link…)
 * in a first-party cookie, so enquiry forms can report it. Keeps the last
 * non-direct arrival for 30 days; a later direct visit does not overwrite it.
 */
export default function LeadAttributionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const firstPageOfSession = !window.sessionStorage.getItem(SESSION_FLAG);
      const touch = touchFromUrl(
        window.location.href,
        firstPageOfSession ? document.referrer : ''
      );
      if (!touch) return;
      const existing = decodeTouch(readCookie(document.cookie, ATTRIBUTION_COOKIE));
      if (isMeaningfulTouch(touch) || !existing) {
        const maxAge = ATTRIBUTION_MAX_AGE_DAYS * 24 * 60 * 60;
        const secure = window.location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = `${ATTRIBUTION_COOKIE}=${encodeTouch(touch)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
      }
      window.sessionStorage.setItem(SESSION_FLAG, '1');
    } catch {
      // Storage or cookies blocked: forms fall back to the submit page URL.
    }
  }, [pathname]);

  return null;
}
