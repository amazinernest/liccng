'use client';

import { useId, useState } from 'react';
import { Check, Copy, PhoneCall } from 'lucide-react';

type Props = { kind: string; title: string; bank: string; accountName: string; accountNumber: string; ussd: { label: string; code: string }[] };

export function GiveCard({ kind, title, bank, accountName, accountNumber, ussd }: Props) {
  const [copied, setCopied] = useState(false);
  const [amount, setAmount] = useState('');
  const id = useId();
  const clean = amount.replace(/\D/g, '');
  const copy = async () => {
    try { await navigator.clipboard.writeText(accountNumber); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };
  return (
    <article className="flex flex-col rounded-sm bg-card p-7 ring-1 ring-rule md:p-10" data-reveal>
      <span className="tag w-fit">{kind}</span>
      <h3 className="mt-6 text-h3">{title}</h3>
      <dl className="mt-8 grid gap-4 text-[0.95rem]">
        <div><dt className="kicker">Account name</dt><dd className="mt-1">{accountName}</dd></div>
        <div><dt className="kicker">Bank</dt><dd className="mt-1">{bank}</dd></div>
        <div>
          <dt className="kicker">Account number</dt>
          <dd className="mt-1 flex flex-wrap items-center gap-3">
            <span className="num text-[2rem] tracking-[-0.03em]">{accountNumber}</span>
            <button type="button" onClick={copy} className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-ink px-3 text-sm text-white hover:bg-navy-3" aria-live="polite">
              {copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied' : 'Copy'}
            </button>
          </dd>
        </div>
      </dl>
      <div className="mt-8 border-t border-rule pt-6">
        <p className="kicker">GTBank USSD quick code{ussd.length > 1 ? 's' : ''}</p>
        <label htmlFor={id} className="field-label mt-4">Amount (₦) — fills in the code for you</label>
        <input id={id} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 5000" className="field num max-w-[14rem]" />
        <ul className="mt-4 grid gap-2">
          {ussd.map((u) => {
            const code = u.code.replace('amount', clean || 'amount');
            return (
              <li key={u.label} className="flex flex-wrap items-center justify-between gap-3 rounded-sm bg-paper px-4 py-3">
                <span><span className="text-sm text-slate">{u.label}</span><span className="num ml-3">{code}</span></span>
                {clean ? (
                  <a href={`tel:${code.replace(/#/g, '%23')}`} className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-signal px-3 text-sm text-ink"><PhoneCall size={15} aria-hidden="true" /> Dial</a>
                ) : (
                  <span className="text-xs text-slate">Enter an amount to dial</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
