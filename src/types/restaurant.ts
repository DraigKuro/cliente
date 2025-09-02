export interface Restaurant {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  mapUrl: string;
  reference: string;
  city?: string;
  logoUrl?: string;
  openingHours?: { open: string; close: string };
  socialLinks?: Record<string, { enabled: boolean; url: string }>;
  cif?: string;
}
