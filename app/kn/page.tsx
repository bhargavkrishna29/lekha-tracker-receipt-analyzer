import type { Metadata } from 'next';
import { CompanyHome } from '@/components/CompanyHome';
import { homeText } from '@/lib/homeText';

export const metadata: Metadata = {
  title: 'ಭಾರ್ಗವ್ ಎಂಜಿನಿಯರಿಂಗ್ | ತುಮಕೂರಿನ ವ್ಯಾಪಾರಗಳಿಗೆ ಪ್ರಚಾರ',
  description: homeText.kn.intro,
  alternates: { canonical: '/kn', languages: { en: '/', kn: '/kn' } },
};

export default function Page() {
  return <CompanyHome lang="kn" />;
}
