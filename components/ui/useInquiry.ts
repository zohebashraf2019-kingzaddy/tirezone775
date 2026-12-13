'use client';

import { useRef, useState } from 'react';
import { useLang } from '../LanguageProvider';

export type SubmitState = { status: 'idle' | 'sending' | 'ok' | 'error'; ref?: string; error?: string; fields?: string[] };

export function useInquiry(kind: 'tire' | 'estimate' | 'contact') {
  const { lang, t } = useLang();
  const started = useRef(Date.now());
  const [state, setState] = useState<SubmitState>({ status: 'idle' });

  async function submit(fd: FormData) {
    fd.set('kind', kind);
    fd.set('lang', lang);
    fd.set('_t', String(started.current));
    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/inquiry', { method: 'POST', body: fd });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) {
        setState({ status: 'ok', ref: j.ref });
        return true;
      }
      setState({
        status: 'error',
        error: res.status === 429 ? t.form.errRate : t.form.errGeneric,
        fields: j.fields,
      });
    } catch {
      setState({ status: 'error', error: t.form.errGeneric });
    }
    return false;
  }

  function reset() {
    started.current = Date.now();
    setState({ status: 'idle' });
  }

  return { state, submit, reset };
}

export function validContact(v: { name: string; phone: string; email: string }) {
  const e: Record<string, boolean> = {};
  if (v.name.trim().length < 2) e.name = true;
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = true;
  return e;
}

export function formatPhone(v: string) {
  const d = v.replace(/\D/g, '').replace(/^1/, '').slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
