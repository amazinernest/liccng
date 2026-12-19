'use client';

import { useLive } from './useLive';

/** On the Sermons page: when the church is streaming on YouTube, the live service plays right here. */
export function LiveNow() {
  const live = useLive();
  if (!live?.live) return null;
  return (
    <section className="on-dark bg-ink pb-16" data-header-theme="dark" aria-labelledby="live-title">
      <div className="container-x">
        <div className="flex flex-wrap items-center gap-3">
          <span className="relative flex h-3 w-3" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" /><span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" /></span>
          <h2 id="live-title" className="text-h3 text-white">Live now{live.title ? ` — ${live.title}` : live.service ? ` — ${live.service}` : ''}</h2>
        </div>
        {live.videoId ? (
          <div className="relative mt-6 aspect-video overflow-hidden rounded-sm bg-black">
            <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${live.videoId}?rel=0`} title={live.title ?? 'Live service'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          </div>
        ) : (
          <a href={live.href} target="_blank" rel="noopener noreferrer" className="btn btn-signal mt-6"><span className="btn-label"><span>Join the service live</span><span aria-hidden="true">Join the service live</span></span></a>
        )}
      </div>
    </section>
  );
}
