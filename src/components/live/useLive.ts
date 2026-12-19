'use client';

import { useEffect, useState } from 'react';

export type LiveStatus = { live: boolean; source: 'youtube' | 'schedule' | 'none'; videoId?: string; title?: string; service?: string; href: string };

/** Checks /api/live on load and every 90 seconds while the tab is open. */
export function useLive() {
  const [status, setStatus] = useState<LiveStatus | null>(null);
  useEffect(() => {
    let alive = true;
    const check = () => {
      if (document.visibilityState === 'hidden') return;
      fetch('/api/live').then((r) => (r.ok ? r.json() : null)).then((s) => alive && s && setStatus(s)).catch(() => {});
    };
    check();
    const t = setInterval(check, 90_000);
    document.addEventListener('visibilitychange', check);
    return () => { alive = false; clearInterval(t); document.removeEventListener('visibilitychange', check); };
  }, []);
  return status;
}
