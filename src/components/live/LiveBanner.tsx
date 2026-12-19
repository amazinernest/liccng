'use client';

import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLive } from './useLive';

/** Floating "Live now" link that appears on every page while a service is streaming. */
export function LiveBanner() {
  const live = useLive();
  const [hidden, setHidden] = useState(false);
  if (!live?.live || hidden) return null;
  const label = live.source === 'youtube' ? live.title : `${live.service ?? 'Service'} is on now`;
  return (
    <div role="status" className="fixed inset-x-3 bottom-3 z-[60] flex justify-center sm:inset-x-auto sm:left-5 sm:bottom-5">
      <div className="flex max-w-[34rem] items-center gap-2 rounded-sm bg-ink p-2 pl-4 text-white shadow-pop ring-1 ring-white/10">
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
        </span>
        <span className="kicker shrink-0 text-red-400">Live</span>
        <span className="min-w-0 flex-1 truncate text-sm">{label}</span>
        <a href={live.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-sm bg-signal px-3 text-sm font-medium text-ink hover:bg-signal-2">
          Watch live <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <button type="button" onClick={() => setHidden(true)} className="grid h-10 w-8 shrink-0 place-items-center text-mist hover:text-white" aria-label="Hide live notice">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
