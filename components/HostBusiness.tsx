'use client';

import { createContext, useContext, useRef, useState } from 'react';
import { businessCategories, checkRegistration, type RegistrationErrors } from '@/lib/businesses';
import styles from '@/app/home.module.css';

const contactEmail = 'hello@tumakuru360.in';
const empty = { businessName: '', category: '', ownerName: '', email: '', phone: '', about: '', website: '' };

const OpenForm = createContext<() => void>(() => {});

/** Any button that opens the "host your business" form. */
export function HostButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const open = useContext(OpenForm);
  return <button type="button" className={className} onClick={open} aria-haspopup="dialog">{children}</button>;
}

/** Holds the form in a dialog, so that HostButton works anywhere inside. */
export function HostBusiness({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [failure, setFailure] = useState('');

  const open = () => {
    if (state === 'done') { setForm(empty); setState('idle'); }
    dialog.current?.showModal();
  };

  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [key]: e.target.value });
    if (key !== 'website') setErrors({ ...errors, [key]: undefined });
  };

  const showErrors = (found: RegistrationErrors) => {
    setErrors(found);
    const first = ['businessName', 'category', 'ownerName', 'phone', 'email'].find((key) => key in found);
    if (first) document.getElementById(first)?.focus();
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setFailure('');
    const { errors: found } = checkRegistration(form);
    if (Object.keys(found).length > 0) return showErrors(found);
    setState('sending');
    try {
      const res = await fetch('/api/register-business', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (res.ok) return setState('done');
      const data = await res.json().catch(() => ({}));
      if (data.errors) showErrors(data.errors);
      else setFailure(data.error ?? 'We could not send your details.');
    } catch {
      setFailure('We could not reach the server.');
    }
    setState('idle');
  }

  const error = (key: keyof RegistrationErrors) => errors[key] && <p id={`${key}-error`} className={styles.error}>{errors[key]}</p>;
  const link = (key: keyof RegistrationErrors) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${key}-error` : undefined });
  const input = (key: 'businessName' | 'ownerName' | 'email' | 'phone', label: string, more: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className={styles.field}>
      <label htmlFor={key}>{label}</label>
      <input id={key} name={key} value={form[key]} onChange={set(key)} {...link(key)} {...more} />
      {error(key)}
    </div>
  );

  return (
    <OpenForm.Provider value={open}>
      {children}
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="host-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div className={styles.sheet}>
          <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>Close</button>
          {state === 'done' ? (
            <div role="status">
              <h2 id="host-title">Thank you, {form.ownerName.trim()}.</h2>
              <p>We have the details for {form.businessName.trim()}. We’ll contact you at {form.phone} or {form.email} about photos, prices and timings.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 id="host-title">Host your business on Tumakuru360</h2>
              {input('businessName', 'Business name', { autoComplete: 'organization', maxLength: 80 })}
              <div className={styles.field}>
                <label htmlFor="category">Type of business</label>
                <select id="category" name="category" value={form.category} onChange={set('category')} {...link('category')}>
                  <option value="">Choose one</option>
                  {businessCategories.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
                </select>
                {error('category')}
              </div>
              {input('ownerName', 'Your name', { autoComplete: 'name', maxLength: 80 })}
              {input('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', maxLength: 20 })}
              {input('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 120 })}
              <div className={`${styles.field} ${styles.wide}`}>
                <label htmlFor="about">About your business (optional)</label>
                <textarea id="about" name="about" rows={3} maxLength={1000} value={form.about} onChange={set('about')} />
              </div>
              <div className={styles.trap} aria-hidden="true">
                <label htmlFor="website">Leave this empty</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
              </div>
              <button type="submit" className={styles.send} disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send my details'}</button>
              {failure && <p role="alert" className={`${styles.error} ${styles.wide}`}>{failure} Please try again, or email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>}
              <p className={`${styles.small} ${styles.wide}`}>We use these details only to contact you about your page.</p>
            </form>
          )}
        </div>
      </dialog>
    </OpenForm.Provider>
  );
}
