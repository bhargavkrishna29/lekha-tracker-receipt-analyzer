import type { Metadata } from 'next';
import { CompanyHome } from '@/components/CompanyHome';

export const metadata: Metadata = { alternates: { canonical: '/', languages: { en: '/', kn: '/kn' } } };

export default function Page() {
  return <CompanyHome lang="en" />;
}
