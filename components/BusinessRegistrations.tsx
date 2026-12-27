'use client';

import { useEffect, useState } from 'react';
import { categoryLabel, type BusinessRegistration } from '@/lib/businesses';

/** Admin list of businesses that signed up for Tumakuru360 on the home page. */
export function BusinessRegistrations() {
  const [rows, setRows] = useState<BusinessRegistration[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/admin/registrations')
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setRows(data.registrations);
      })
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <section className="mb-lg bg-surface rounded-2xl border border-outline-variant shadow-sm overflow-hidden">
      <h3 className="px-lg py-md font-headline-sm font-bold text-on-surface border-b border-outline-variant">
        Tumakuru360 sign-ups{rows && rows.length > 0 ? ` (${rows.length})` : ''}
      </h3>
      {error && <p className="px-lg py-md font-body-sm text-error">{error}</p>}
      {!error && !rows && <p className="px-lg py-md font-body-sm text-on-surface-variant">Loading…</p>}
      {rows?.length === 0 && <p className="px-lg py-md font-body-sm text-on-surface-variant">No sign-ups yet. Businesses that register on the home page appear here.</p>}
      {rows && rows.length > 0 && (
        <ul className="divide-y divide-outline-variant/40">
          {rows.map((r) => (
            <li key={r.id} className="px-lg py-md flex flex-wrap items-center gap-x-lg gap-y-xs font-body-sm text-on-surface">
              <span className="flex-1 min-w-[180px]">
                <strong className="block">{r.businessName}</strong>
                <span className="text-on-surface-variant">{r.ownerName}, {categoryLabel(r.category)}{r.createdAt ? `, ${new Date(r.createdAt).toLocaleDateString()}` : ''}</span>
                {r.about && <span className="block mt-xs">{r.about}</span>}
                {!r.emailed && <span className="block mt-xs text-error">The email about this one was not sent.</span>}
              </span>
              <a className="text-primary underline" href={`tel:${r.phone}`}>{r.phone}</a>
              <a className="text-primary underline" href={`https://wa.me/${r.phone.slice(1)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a className="text-primary underline break-all" href={`mailto:${r.email}`}>{r.email}</a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
