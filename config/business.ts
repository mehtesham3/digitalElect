export interface BusinessHours {
  /** 24-hour HH:MM format in Asia/Kolkata */
  open: string;
  /** 24-hour HH:MM format in Asia/Kolkata [CONFIRM: earlier brief said 9 PM] */
  close: string;
  display: string;
  timezone: 'Asia/Kolkata';
}

export interface BusinessRating {
  score: number;
  source: string;
  note: string;
}

export interface BusinessConfig {
  name: string;
  hindiName: string;
  shortMonogram: string;
  city: string;
  state: string;
  stateShort: string;
  postalCode: string;
  address: string;
  plusCode: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  siteUrl: string;
  geo: {
    latitude: string;
    longitude: string;
  };
  directionsNote: string;
  email: string;
  phones: readonly string[];
  whatsappNumber: string;
  hours: BusinessHours;
  rating: BusinessRating;
  brands: readonly string[];
  retailSummary: readonly string[];
  servicesSummary: readonly string[];
  social: {
    googleMaps: string;
    whatsapp: string;
  };
  adminPin: string;
  web3formsAccessKey: string;
}

export const BUSINESS: BusinessConfig = {
  name: 'Digital Enterprises',
  hindiName: 'डिजिटल इंटरप्राइजेज',
  shortMonogram: 'DE',
  city: 'Singrauli',
  state: 'Madhya Pradesh',
  stateShort: 'MP',
  postalCode: '486889',
  address: '[PLACEHOLDER: FULL ADDRESS], Singrauli, Madhya Pradesh 486889',
  plusCode: '6M27+2MW Singrauli',
  mapsUrl: 'https://maps.app.goo.gl/uC27oRDrcmEYYPmM7',
  mapsEmbedUrl: 'https://www.google.com/maps?q=6M27%2B2MW+Singrauli&output=embed',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com',
  geo: {
    latitude: '[PLACEHOLDER: LATITUDE]',
    longitude: '[PLACEHOLDER: LONGITUDE]',
  },
  directionsNote: '[PLACEHOLDER: HOW TO FIND US — LANDMARKS & FLOOR]',
  email: '[PLACEHOLDER: EMAIL]',
  // Digits to complete
  phones: ['9826503111', '9926589xxx', '9425967520'],
  whatsappNumber: '9826503111',
  hours: {
    open: '10:00',
    // [CONFIRM: earlier brief said 9 PM]
    close: '22:00',
    display: 'Daily, 10:00 AM – 10:00 PM',
    timezone: 'Asia/Kolkata',
  },
  rating: {
    score: 4.7,
    source: 'Google Maps',
    //note: 'As seen on Google Maps',
  },
  // Plain text wordmarks, no endorsement claims
  brands: [
    'HP',
    'Dell',
    'Lenovo',
    'Hikvision',
    'D-Link',
    'Tenda',
    'Epson',
    'Canon',
    'SanDisk',
    'Intex',
    'Compaq',
  ],
  retailSummary: [
    'Laptops',
    'Printers',
    'Cameras & CCTV',
    'CPUs & PC Components',
    'Keyboards & Mice',
    'Networking',
    'Printer Ink & Spares',
    'Pen Drives & Accessories',
  ],
  servicesSummary: [
    'Laptop & Printer Repair (screen replacement, chip-level diagnostics, tune-ups)',
    'On-Site CCTV & Networking Installation',
    'Custom PC Upgrades (CPU assembly, RAM/SSD upgrades)',
    'Printer Servicing & Ink Refill',
  ],
  social: {
    googleMaps: 'https://maps.app.goo.gl/uC27oRDrcmEYYPmM7',
    whatsapp: 'https://wa.me/919826503111',
  },
  adminPin: process.env.NEXT_PUBLIC_ADMIN_PIN ?? '',
  web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
};

/**
 * Normalizes a phone number for tel: or wa.me links.
 * Preserves placeholder 'x' characters if digits are incomplete.
 */
function normalizeDigits(raw: string): string {
  return raw.replace(/[^0-9x]/gi, '');
}

/**
 * Builds a WhatsApp click-to-chat URL for the business WhatsApp number
 * or a specific phone number.
 */
export function whatsappLink(message?: string, phoneNumber?: string): string {
  const digits = normalizeDigits(phoneNumber ?? BUSINESS.whatsappNumber);
  const withCountry = digits.length === 10 ? `91${digits}` : digits;
  const base = `https://wa.me/${withCountry}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Builds a tel: URI for a given phone number.
 */
export function telLink(number: string): string {
  const cleaned = normalizeDigits(number);
  const formatted = cleaned.length === 10 ? `+91${cleaned}` : cleaned;
  return `tel:${formatted}`;
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

/**
 * Returns true if the store is currently open in Asia/Kolkata (IST).
 */
export function isOpenNow(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: BUSINESS.hours.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const currentMinutes = hour * 60 + minute;

  const openMinutes = parseMinutes(BUSINESS.hours.open);
  const closeMinutes = parseMinutes(BUSINESS.hours.close);

  return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
}
