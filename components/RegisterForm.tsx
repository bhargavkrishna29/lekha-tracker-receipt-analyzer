'use client';

import { useState } from 'react';
import { businessCategories, checkRegistration, type RegistrationErrors } from '@/lib/businesses';
import styles from '@/app/home.module.css';

const contactEmail = 'hello@tumakuru360.in';

/** The sign-up form, with a picture of the listing that fills in as the owner types. */
export function RegisterForm() {
  const [form, setForm] = useState({ businessName: '', category: '', email: '', phone: '', website: '' });
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [failure, setFailure] = useState('');

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [key]: e.target.value });
    if (key !== 'website') setErrors({ ...errors, [key]: undefined });
  };

  const showErrors = (found: RegistrationErrors) => {
    setErrors(found);
    document.getElementById(Object.keys(found)[0])?.focus();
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
      else setFailure(data.error ?? 'We could not save your details.');
    } catch {
      setFailure('We could not reach the server.');
    }
    setState('idle');
  }

  const field = (key: 'businessName' | 'email' | 'phone', label: string, more: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className={styles.field}>
      <label htmlFor={key}>{label}</label>
      <input id={key} name={key} value={form[key]} onChange={set(key)} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} {...more} />
      {errors[key] && <p id={`${key}-error`} className={styles.error}>{errors[key]}</p>}
    </div>
  );

  const category = businessCategories.find((c) => c.slug === form.category);

  return (
    <div className={styles.register}>
      {state === 'done' ? (
        <div className={styles.done} role="status">
          <h2>Thank you. We have your details.</h2>
          <p>We’ll contact you at {form.phone} or {form.email} to collect your photos, prices and timings.</p>
          <a href="https://tumakuru360.in/">See Tumakuru360</a>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className={styles.form}>
          {field('businessName', 'Business name', { autoComplete: 'organization', maxLength: 80 })}
          <div className={styles.field}>
            <label htmlFor="category">Type of business</label>
            <select id="category" name="category" value={form.category} onChange={set('category')} aria-invalid={!!errors.category} aria-describedby={errors.category ? 'category-error' : undefined}>
              <option value="">Choose one</option>
              {businessCategories.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
            </select>
            {errors.category && <p id="category-error" className={styles.error}>{errors.category}</p>}
          </div>
          {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', maxLength: 20 })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 120 })}
          <div className={styles.trap} aria-hidden="true">
            <label htmlFor="website">Leave this empty</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
          </div>
          <button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Register my business'}</button>
          {failure && <p role="alert" className={styles.error}>{failure} Please try again, or email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>}
          <p className={styles.small}>We use these details only to contact you about your listing.</p>
        </form>
      )}

      <div className={styles.preview} aria-hidden="true">
        <div className={styles.card}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={form.category} src={`/categories/${category?.slug ?? 'restaurants'}.webp`} alt="" />
          <div>
            <strong>{form.businessName.trim() || 'Your business name'}</strong>
            <span>{category?.label ?? 'Type of business'} in Tumakuru</span>
            <span className={styles.call}>Call or WhatsApp</span>
          </div>
        </div>
        <p>How your listing could look</p>
      </div>
    </div>
  );
}
