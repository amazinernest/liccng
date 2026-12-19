'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';
import { CHURCH } from '@/lib/content';

/**
 * No server is needed: on submit the visitor's own email app opens with the message ready to send
 * to the church office. (Swap for a server-side form later if the church wants messages stored.)
 */
export function ContactForm({ subject }: { subject?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') ?? '').trim();
    const phone = String(fd.get('phone') ?? '').trim();
    const topic = String(fd.get('topic') ?? '').trim();
    const message = String(fd.get('message') ?? '').trim();
    const errs: Record<string, string> = {};
    if (name.length < 2) errs.name = 'Please tell us your name';
    if (message.length < 5) errs.message = 'Please write a short message';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const body = `${message}\n\nFrom: ${name}${phone ? `\nPhone: ${phone}` : ''}`;
    window.location.href = `mailto:${CHURCH.email}?subject=${encodeURIComponent(topic || 'Message from the LICC website')}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 rounded-sm bg-card p-6 ring-1 ring-rule md:p-10" aria-labelledby="cf-title">
      <h2 id="cf-title" className="text-h3">Send us a message</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="field-label">Your name <span className="text-down" aria-hidden="true">*</span></label>
          <input id="cf-name" name="name" autoComplete="name" className="field" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'cf-name-e' : undefined} />
          {errors.name && <p id="cf-name-e" className="field-error" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-phone" className="field-label">Phone (optional)</label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-topic" className="field-label">Subject</label>
          <input id="cf-topic" name="topic" defaultValue={subject ?? ''} placeholder="e.g. Prayer request, joining a department" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-msg" className="field-label">Message <span className="text-down" aria-hidden="true">*</span></label>
          <textarea id="cf-msg" name="message" rows={6} className="field resize-y" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'cf-msg-e' : undefined} />
          {errors.message && <p id="cf-msg-e" className="field-error" role="alert">{errors.message}</p>}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-ink">
          <span className="btn-icon" aria-hidden="true"><Mail size={16} /></span>
          <span className="btn-label"><span>Send message</span><span aria-hidden="true">Send message</span></span>
        </button>
        <p className="text-sm text-slate">Opens your email app, addressed to {CHURCH.email}.</p>
      </div>
      {opened && <p role="status" className="rounded-sm bg-[#eaf2e8] px-4 py-3 text-sm text-emerald">Your email app should now be open with your message. If nothing happened, email us directly at {CHURCH.email}.</p>}
    </form>
  );
}
