// Same categories as tumakuru360.in. Some have photos in public/categories, credited at tumakuru360.in/credits/.
export const businessCategories = [
  { slug: 'restaurants', label: 'Restaurants' },
  { slug: 'marriage-halls', label: 'Marriage halls' },
  { slug: 'construction', label: 'Construction' },
  { slug: 'car-rentals', label: 'Car rentals' },
  { slug: 'clinics', label: 'Clinics' },
  { slug: 'coaching', label: 'Coaching' },
  { slug: 'homestays', label: 'Homestays' },
  { slug: 'properties', label: 'Properties' },
  { slug: 'shops', label: 'Shops' },
  { slug: 'salons', label: 'Salons' },
  { slug: 'photography', label: 'Photography' },
  { slug: 'home-services', label: 'Home services' },
] as const;

export const categoryLabel = (slug: string) => businessCategories.find((c) => c.slug === slug)?.label ?? slug;

export type BusinessRegistration = {
  id: string;
  businessName: string;
  category: string;
  ownerName: string;
  email: string;
  phone: string;
  about: string;
  emailed: boolean;
  createdAt: string | null;
};

export type RegistrationInput = Omit<BusinessRegistration, 'id' | 'emailed' | 'createdAt'>;
export type RegistrationErrors = Partial<Record<keyof RegistrationInput, string>>;

/** Checks the form. Used in the browser and again on the server. */
export function checkRegistration(raw: Record<string, unknown>): { value: RegistrationInput; errors: RegistrationErrors } {
  const text = (key: string) => (typeof raw[key] === 'string' ? (raw[key] as string).trim() : '');
  const line = (key: string) => text(key).replace(/\s+/g, ' ');
  const phoneText = text('phone');
  let phone = phoneText.replace(/[\s().-]/g, '');
  if (/^0?[1-9]\d{9}$/.test(phone)) phone = `+91${phone.slice(-10)}`;
  else if (/^91\d{10}$/.test(phone)) phone = `+${phone}`;
  const value = { businessName: line('businessName'), category: text('category'), ownerName: line('ownerName'), about: text('about').slice(0, 1000), email: text('email').toLowerCase(), phone };

  const errors: RegistrationErrors = {};
  if (value.businessName.length < 2 || value.businessName.length > 80) errors.businessName = 'Enter your business name.';
  if (!businessCategories.some((c) => c.slug === value.category)) errors.category = 'Choose the type of business.';
  if (value.ownerName.length < 2 || value.ownerName.length > 80) errors.ownerName = 'Enter your name.';
  if (value.email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.email)) errors.email = 'Enter an email like name@example.com.';
  if (!/^\+[1-9]\d{9,13}$/.test(phone)) errors.phone = 'Enter a 10-digit phone number.';
  return { value, errors };
}
