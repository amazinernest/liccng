'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Play } from 'lucide-react';

/** Loads the YouTube player only when someone presses play (faster pages, no tracking until then). */
export function YouTube({ id, title, sizes = '(min-width:1024px) 60vw, 100vw', thumb = 'max' }: { id: string; title: string; sizes?: string; thumb?: 'max' | 'hq' }) {
  const [play, setPlay] = useState(false);
  const [thumbSrc, setThumb] = useState(`https://i.ytimg.com/vi/${id}/${thumb === 'hq' ? 'hqdefault' : 'maxresdefault'}.jpg`);
  return (
    <div className="relative aspect-video overflow-hidden rounded-sm bg-black">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play: ${title}`} data-cursor="Play">
          <Image src={thumbSrc} onError={() => setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)} alt="" fill sizes={sizes} className="object-cover opacity-90 transition-opacity group-hover:opacity-100" />
          <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-signal text-ink shadow-pop transition-transform duration-500 group-hover:scale-110">
            <Play size={28} fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
