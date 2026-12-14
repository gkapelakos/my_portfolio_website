'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function ContactForm() {
  const t = useTranslations('Contact');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>{t('name')}<input name="name" required autoComplete="name" /></label>
      <label>{t('email')}<input name="email" type="email" required autoComplete="email" /></label>
      <label>{t('message')}<textarea name="message" required rows={5} /></label>
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? t('sending') : t('send')}</button>
      <p role="status">{status === 'success' ? t('success') : status === 'error' ? t('error') : ''}</p>
    </form>
  );
}
