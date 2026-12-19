'use client';

import { useEffect, useMemo, useState } from 'react';
import { YouTube } from '@/components/home/YouTube';

type Video = { id: string; title: string; published: string };

const TZ = 'Africa/Lagos';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const PAGE = 24;

function ym(iso: string) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: 'numeric' }).formatToParts(new Date(iso));
  return { y: Number(parts.find((p) => p.type === 'year')?.value), m: Number(parts.find((p) => p.type === 'month')?.value) };
}
const day = (iso: string) => new Intl.DateTimeFormat('en-GB', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));

function Pill({ active, onClick, children, label }: { active: boolean; onClick: () => void; children: React.ReactNode; label?: string }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} aria-label={label}
      className={`inline-flex min-h-10 items-center rounded-sm px-4 text-sm transition-colors ${active ? 'bg-ink text-white' : 'bg-card text-ink ring-1 ring-rule hover:bg-paper-2'}`}>
      {children}
    </button>
  );
}

/** Sermon library grouped by month, with year and month filters (kept in the address as ?year=2026&month=1). */
export function SermonArchive({ videos }: { videos: Video[] }) {
  const items = useMemo(() => videos.filter((v) => v.published).map((v) => ({ ...v, ...ym(v.published) })), [videos]);
  const years = useMemo(() => [...new Set(items.map((v) => v.y))].sort((a, b) => b - a), [items]);
  const [year, setYear] = useState<number | null>(null);
  const [month, setMonth] = useState<number | null>(null);
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const y = Number(q.get('year')); const m = Number(q.get('month'));
    if (years.includes(y)) { setYear(y); if (m >= 1 && m <= 12) setMonth(m); }
  }, [years]);

  function apply(y: number | null, m: number | null) {
    setYear(y); setMonth(m); setShown(PAGE);
    const url = new URL(window.location.href);
    if (y) url.searchParams.set('year', String(y)); else url.searchParams.delete('year');
    if (y && m) url.searchParams.set('month', String(m)); else url.searchParams.delete('month');
    window.history.replaceState(null, '', url);
  }

  const months = useMemo(() => (year ? [...new Set(items.filter((v) => v.y === year).map((v) => v.m))].sort((a, b) => b - a) : []), [items, year]);
  const filtered = useMemo(() => items.filter((v) => (!year || v.y === year) && (!month || v.m === month)), [items, year, month]);
  const visible = filtered.slice(0, shown);
  const groups = useMemo(() => {
    const out: { key: string; label: string; list: typeof visible }[] = [];
    for (const v of visible) {
      const key = `${v.y}-${v.m}`;
      if (out.at(-1)?.key !== key) out.push({ key, label: `${MONTHS[v.m - 1]} ${v.y}`, list: [] });
      out.at(-1)!.list.push(v);
    }
    return out;
  }, [visible]);

  return (
    <div>
      <div className="grid gap-4 border-y border-rule py-6" role="group" aria-label="Filter sermons">
        <div className="flex flex-wrap items-center gap-2">
          <span className="kicker mr-2 w-16">Year</span>
          <Pill active={!year} onClick={() => apply(null, null)}>All</Pill>
          {years.map((y) => <Pill key={y} active={year === y} onClick={() => apply(y, null)}>{y}</Pill>)}
        </div>
        {year && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="kicker mr-2 w-16">Month</span>
            <Pill active={!month} onClick={() => apply(year, null)} label={`All months of ${year}`}>All of {year}</Pill>
            {months.map((m) => <Pill key={m} active={month === m} onClick={() => apply(year, m)} label={`${MONTHS[m - 1]} ${year}`}>{MONTHS[m - 1]}</Pill>)}
          </div>
        )}
      </div>

      <p className="mt-6 text-sm text-slate" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'message' : 'messages'}{year ? ` in ${month ? `${MONTHS[month - 1]} ` : ''}${year}` : ''}
      </p>

      {groups.map((g) => (
        <section key={g.key} className="mt-12" aria-label={g.label}>
          <h3 className="text-h3">{g.label}</h3>
          <ul className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {g.list.map((v) => (
              <li key={v.id}>
                <YouTube id={v.id} title={v.title} thumb="hq" sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />
                <h4 className="mt-4 text-[1.05rem] font-medium leading-snug">{v.title}</h4>
                <p className="num mt-1.5 text-sm text-slate">{day(v.published)}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {filtered.length === 0 && <p className="mt-12 text-slate">No messages for this period yet.</p>}
      {shown < filtered.length && (
        <div className="mt-14 flex justify-center">
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="btn btn-ink">
            <span className="btn-label"><span>Show more messages</span><span aria-hidden="true">Show more messages</span></span>
          </button>
        </div>
      )}
    </div>
  );
}
