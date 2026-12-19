export function Marquee({ items }: { items: string[] }) {
  const row = (k: string) => (
    <ul className="flex shrink-0 items-center" aria-hidden={k === 'b' ? true : undefined}>
      {items.map((t, i) => (
        <li key={`${k}${i}`} className="flex items-center gap-8 px-8 font-serif text-[clamp(1.4rem,2.6vw,2.2rem)] italic leading-none">
          {t}<span className="text-[0.6em] not-italic" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group overflow-hidden bg-signal py-5 text-ink" aria-label={items.join('. ')}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]" style={{ ['--marquee-duration' as string]: '40s' }}>
        {row('a')}{row('b')}
      </div>
    </div>
  );
}
