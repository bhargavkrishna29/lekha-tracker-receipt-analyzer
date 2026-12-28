// Same categories as tumakuru360.in. Some have photos in public/categories, credited at tumakuru360.in/credits/.
export const businessCategories = [
  { slug: 'restaurants', label: 'Restaurants', kn: 'ಹೋಟೆಲ್‌ಗಳು' },
  { slug: 'marriage-halls', label: 'Marriage halls', kn: 'ಕಲ್ಯಾಣ ಮಂಟಪಗಳು' },
  { slug: 'construction', label: 'Construction', kn: 'ಕಟ್ಟಡ ನಿರ್ಮಾಣ' },
  { slug: 'car-rentals', label: 'Car rentals', kn: 'ಕಾರು ಬಾಡಿಗೆ' },
  { slug: 'clinics', label: 'Clinics', kn: 'ಕ್ಲಿನಿಕ್‌ಗಳು' },
  { slug: 'coaching', label: 'Coaching', kn: 'ಕೋಚಿಂಗ್' },
  { slug: 'homestays', label: 'Homestays', kn: 'ಹೋಂಸ್ಟೇಗಳು' },
  { slug: 'properties', label: 'Properties', kn: 'ಆಸ್ತಿ' },
  { slug: 'shops', label: 'Shops', kn: 'ಅಂಗಡಿಗಳು' },
  { slug: 'salons', label: 'Salons', kn: 'ಸಲೂನ್‌ಗಳು' },
  { slug: 'photography', label: 'Photography', kn: 'ಫೋಟೋಗ್ರಫಿ' },
  { slug: 'home-services', label: 'Home services', kn: 'ಮನೆ ಸೇವೆಗಳು' },
] as const;

/** Chosen when none of the categories fit. The person then writes what they are looking for. */
export const OTHER = 'other';

/** The type of business in words, such as "Shops" or "Others: tailoring classes". */
export const typeLabel = (r: { category: string; otherCategory?: string }) =>
  r.category === OTHER ? `Others: ${r.otherCategory ?? ''}` : businessCategories.find((c) => c.slug === r.category)?.label ?? r.category;

export type BusinessRegistration = {
  id: string;
  businessName: string;
  category: string;
  /** Filled in only when category is "other". */
  otherCategory: string;
  ownerName: string;
  /** Empty when they left it out. The phone number is always there. */
  email: string;
  phone: string;
  about: string;
  emailed: boolean;
  createdAt: string | null;
};

export type RegistrationInput = Omit<BusinessRegistration, 'id' | 'emailed' | 'createdAt'>;
export type RegistrationErrors = Partial<Record<keyof RegistrationInput, string>>;

/** Checks the form. Used in the browser and again on the server. tumakuru360.in has a copy in app/register.ts. */
export function checkRegistration(raw: Record<string, unknown>): { value: RegistrationInput; errors: RegistrationErrors } {
  const text = (key: string) => (typeof raw[key] === 'string' ? (raw[key] as string).trim() : '');
  const line = (key: string) => text(key).replace(/\s+/g, ' ');
  const phoneText = text('phone');
  let phone = phoneText.replace(/[\s().-]/g, '');
  if (/^0?[1-9]\d{9}$/.test(phone)) phone = `+91${phone.slice(-10)}`;
  else if (/^91\d{10}$/.test(phone)) phone = `+${phone}`;
  const category = text('category');
  const value = {
    businessName: line('businessName'),
    category,
    otherCategory: category === OTHER ? line('otherCategory') : '',
    ownerName: line('ownerName'),
    about: text('about').slice(0, 1000),
    email: text('email').toLowerCase(),
    phone,
  };

  const hasLetter = (s: string) => /\p{L}/u.test(s);
  const words = (s: string) => s.length >= 2 && s.length <= 80 && hasLetter(s);
  const errors: RegistrationErrors = {};
  if (!words(value.businessName)) errors.businessName = 'Enter your business name.';
  if (category !== OTHER && !businessCategories.some((c) => c.slug === category)) errors.category = 'Choose the type of business.';
  if (category === OTHER && !words(value.otherCategory)) errors.otherCategory = 'Tell us what you are looking for.';
  if (!words(value.ownerName) || /\d/.test(value.ownerName)) errors.ownerName = 'Enter your name, without numbers.';
  if (value.email && (value.email.length > 120 || !/^[^\s@,;<>()"]+@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(value.email) || /^\.|\.\.|\.@/.test(value.email))) errors.email = 'Enter an email like name@example.com, or leave this empty.';
  // Indian numbers have 10 digits after +91. Other countries differ.
  if (!/^\+(91[1-9]\d{9}|(?!91)[1-9]\d{8,13})$/.test(phone) || /(\d)\1{8}/.test(phone)) errors.phone = 'Enter a 10-digit phone number.';
  if (value.about && !hasLetter(value.about)) errors.about = 'Write a few words, or leave this empty.';
  return { value, errors };
}
