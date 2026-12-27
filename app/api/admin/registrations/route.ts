// Lists businesses that asked for a Tumakuru360 page on the home page. Admins only.
import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { adminDb } from '@/lib/firebase-admin';
import type { BusinessRegistration } from '@/lib/businesses';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });
    const user = await adminDb.collection('users').doc(session.user.id).get();
    if (user.data()?.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const snap = await adminDb.collection('businessRegistrations').orderBy('createdAt', 'desc').limit(200).get();
    const registrations = snap.docs.map((doc) => {
      const d = doc.data();
      return { id: doc.id, businessName: d.businessName, category: d.category, otherCategory: d.otherCategory ?? '', ownerName: d.ownerName, about: d.about, emailed: d.emailed === true, email: d.email, phone: d.phone, createdAt: d.createdAt?.toDate().toISOString() ?? null } satisfies BusinessRegistration;
    });
    return NextResponse.json({ registrations });
  } catch (err) {
    console.error('Could not list business registrations:', err);
    return NextResponse.json({ error: 'Could not load sign-ups' }, { status: 500 });
  }
}
