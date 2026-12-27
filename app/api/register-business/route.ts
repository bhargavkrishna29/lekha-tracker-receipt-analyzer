// A business asked for a page on Tumakuru360 from the company home page.
// The details are emailed to us, with a copy in Firestore in case the email fails.
// Only the server can read or write that collection: firestore.rules has no rule for it.
import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebase-admin';
import { checkRegistration } from '@/lib/businesses';
import { emailRegistration } from '@/lib/mail';
import { checkRateLimit } from '@/lib/rateLimit';

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req);
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many tries from this connection.' }, { status: 429, headers: { 'Retry-After': String(limit.retryAfter ?? 3600) } });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Nothing was sent.' }, { status: 400 });

  // People can't see this field, so only bots fill it in. Pretend it worked.
  if (body.website) return NextResponse.json({ ok: true });

  const { value, errors } = checkRegistration(body);
  if (Object.keys(errors).length > 0) return NextResponse.json({ errors }, { status: 400 });

  const emailed = await emailRegistration(value).then(() => true, (err) => {
    console.error('Could not email business registration:', err);
    return false;
  });
  // Firestore keeps retrying for minutes when it can't connect, so stop waiting after 8 seconds.
  const save = adminDb.collection('businessRegistrations').add({ ...value, emailed, createdAt: FieldValue.serverTimestamp() });
  const tooSlow = new Promise((_, reject) => setTimeout(() => reject(new Error('Firestore took too long')), 8000));
  const saved = await Promise.race([save, tooSlow]).then(() => true, (err) => {
    console.error('Could not save business registration:', err);
    return false;
  });

  if (!emailed && !saved) return NextResponse.json({ error: 'We could not send your details.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
