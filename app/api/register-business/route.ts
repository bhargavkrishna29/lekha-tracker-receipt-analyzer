// Saves a sign-up from the bhargavengineering.com home page.
// Only the server can read or write this collection: firestore.rules has no rule for it.
import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from '@/lib/firebase-admin';
import { checkRegistration } from '@/lib/businesses';
import { checkRateLimit } from '@/lib/rateLimit';

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req);
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many tries. Please wait an hour, or email us.' }, { status: 429, headers: { 'Retry-After': String(limit.retryAfter ?? 3600) } });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Nothing was sent.' }, { status: 400 });

  // People can't see this field, so only bots fill it in. Pretend it worked.
  if (body.website) return NextResponse.json({ ok: true });

  const { value, errors } = checkRegistration(body);
  if (Object.keys(errors).length > 0) return NextResponse.json({ errors }, { status: 400 });

  try {
    await adminDb.collection('businessRegistrations').add({ ...value, createdAt: FieldValue.serverTimestamp() });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Could not save business registration:', err);
    return NextResponse.json({ error: 'We could not save your details.' }, { status: 500 });
  }
}
