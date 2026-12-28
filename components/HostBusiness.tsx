'use client';

import { createContext, useContext, useRef, useState } from 'react';
import { OTHER, businessCategories, checkRegistration, type RegistrationErrors } from '@/lib/businesses';
import { homeText, type Lang } from '@/lib/homeText';
import styles from '@/app/home.module.css';

const contactEmail = 'hello@tumakuru360.in';
const empty = { businessName: '', category: '', otherCategory: '', ownerName: '', email: '', phone: '', about: '', website: '' };

const OpenForm = createContext<() => void>(() => {});

/** Any button that opens the "host your business" form. */
export function HostButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const open = useContext(OpenForm);
  return <button type="button" className={className} onClick={open} aria-haspopup="dialog">{children}</button>;
}

/** Holds the form in a dialog, so that HostButton works anywhere inside. */
export function HostBusiness({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = homeText[lang].form;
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
    if (key !== 'website') setErrors((old) => ({ ...old, [key]: undefined }));
  };

  // Checks a field when the person leaves it. Empty fields wait until they press Send.
  const leave = (key: keyof RegistrationErrors) => () => {
    if (form[key].trim()) setErrors((old) => ({ ...old, [key]: checkRegistration(form).errors[key] }));
  };

  const showErrors = (found: RegistrationErrors) => {
    setErrors(found);
    const first = ['businessName', 'category', 'otherCategory', 'ownerName', 'phone', 'email', 'about'].find((key) => key in found);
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
      else setFailure(res.status === 429 ? t.tooMany : t.notSent);
    } catch {
      setFailure(t.offline);
    }
    setState('idle');
  }

  const error = (key: keyof RegistrationErrors) => errors[key] && <p id={`${key}-error`} className={styles.error}>{t.errors[key as keyof typeof t.errors]}</p>;
  const link = (key: keyof RegistrationErrors) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${key}-error` : undefined });
  const input = (key: 'businessName' | 'otherCategory' | 'ownerName' | 'email' | 'phone', label: string, more: React.InputHTMLAttributes<HTMLInputElement>, wide = false) => (
    <div className={wide ? `${styles.field} ${styles.wide}` : styles.field}>
      <label htmlFor={key}>{label}</label>
      <input id={key} name={key} value={form[key]} onChange={set(key)} onBlur={leave(key)} required={key !== 'email'} {...link(key)} {...more} />
      {error(key)}
    </div>
  );

  return (
    <OpenForm.Provider value={open}>
      {children}
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="host-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div className={styles.sheet}>
          <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>{t.close}</button>
          {state === 'done' ? (
            <div role="status">
              <h2 id="host-title">{t.thanks(form.ownerName.trim())}</h2>
              <p>{t.next(form.businessName.trim(), form.phone, form.email)}</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 id="host-title">{t.title}</h2>
              {input('businessName', t.businessName, { autoComplete: 'organization', maxLength: 80 })}
              <div className={styles.field}>
                <label htmlFor="category">{t.category}</label>
                <select id="category" name="category" value={form.category} onChange={set('category')} required {...link('category')}>
                  <option value="">{t.choose}</option>
                  {businessCategories.map((c) => <option key={c.slug} value={c.slug}>{lang === 'kn' ? c.kn : c.label}</option>)}
                  <option value={OTHER}>{t.other}</option>
                </select>
                {error('category')}
              </div>
              {form.category === OTHER && input('otherCategory', t.otherCategory, { maxLength: 80 }, true)}
              {input('ownerName', t.ownerName, { autoComplete: 'name', maxLength: 80 })}
              {input('phone', t.phone, { type: 'tel', autoComplete: 'tel', maxLength: 20 })}
              {input('email', t.email, { type: 'email', autoComplete: 'email', maxLength: 120 })}
              <div className={`${styles.field} ${styles.wide}`}>
                <label htmlFor="about">{t.about}</label>
                <textarea id="about" name="about" rows={3} maxLength={1000} value={form.about} onChange={set('about')} onBlur={leave('about')} {...link('about')} />
                {error('about')}
              </div>
              <div className={styles.trap} aria-hidden="true">
                <label htmlFor="website">Leave this empty</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
              </div>
              {/* preventDefault keeps focus in the field: an error appearing on blur would move this button away mid-click. */}
              <button type="submit" className={styles.send} onMouseDown={(e) => e.preventDefault()} disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
              {failure && <p role="alert" className={`${styles.error} ${styles.wide}`}>{failure} {t.retry} <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>}
              <p className={`${styles.small} ${styles.wide}`}>{t.privacy}</p>
            </form>
          )}
        </div>
      </dialog>
    </OpenForm.Provider>
  );
}
