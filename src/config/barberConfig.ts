// ============================================================================
// LINK DI PRENOTAZIONE ESTERNI (modifica qui quando la piattaforma è pronta)
// ============================================================================
export const BOOKING_URL_HAMZA = ''; // es. 'https://piattaforma.it/the-barbers-hamza'
export const BOOKING_URL_SIMO = ''; // es. 'https://piattaforma.it/the-barbers-simo'

// ============================================================================
// DATI DEI DUE NEGOZI (NON modificare nomi e indirizzi ufficiali)
// ============================================================================
export type ShopId = 'hamza' | 'simo';

export interface OpeningHour {
  day: string;
  hours: string;
}

export interface BarberMember {
  id: string;
  name: string;
  role: string;
}

export interface ShopData {
  id: ShopId;
  name: string;
  signature: 'Hamza' | 'Simo';
  manager: string;
  streetAddress: string;
  city: string;
  postalCode: string;
  fullAddress: string;
  phone: string | null;
  phonePlaceholder: string;
  whatsappUrl: string | null;
  googleMapsUrl: string;
  googleReviewUrl: string | null;
  bookingUrl: string;
  heroImageUrl: string;
  openingHoursPlaceholder: string;
  openingHours: OpeningHour[];
  barbers: BarberMember[];
}

export const SHOPS: Record<ShopId, ShopData> = {
  hamza: {
    id: 'hamza',
    name: 'The Barbers Hamza',
    signature: 'Hamza',
    manager: 'Hamza',
    streetAddress: 'Via Emanuele Filiberto 6b',
    city: 'Fossano',
    postalCode: '12045',
    fullAddress: 'Via Emanuele Filiberto 6b, Fossano',
    phone: null, // Sostituire null con es. '+39 0172 000000'
    phonePlaceholder: 'Numero di telefono in arrivo',
    whatsappUrl: null, // Sostituire null con es. 'https://wa.me/39...'
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Via+Emanuele+Filiberto+6b+Fossano',
    googleReviewUrl: null, // Inserire link diretto Google Review
    bookingUrl: BOOKING_URL_HAMZA,
    heroImageUrl: '/src/assets/images/shop_hamza_interior_1796685807008.jpg',
    openingHoursPlaceholder: 'Orari in arrivo',
    openingHours: [
      {day: 'Lunedì', hours: 'Orari in arrivo'},
      {day: 'Martedì', hours: 'Orari in arrivo'},
      {day: 'Mercoledì', hours: 'Orari in arrivo'},
      {day: 'Giovedì', hours: 'Orari in arrivo'},
      {day: 'Venerdì', hours: 'Orari in arrivo'},
      {day: 'Sabato', hours: 'Orari in arrivo'},
      {day: 'Domenica', hours: 'Orari in arrivo'},
    ],
    barbers: [
      {id: 'hamza', name: 'Hamza', role: 'Responsabile e Barbiere'},
      {id: 'hamza-staff', name: 'Staff in arrivo', role: 'Barbiere'},
    ],
  },
  simo: {
    id: 'simo',
    name: 'The Barbers Simo',
    signature: 'Simo',
    manager: 'Simo',
    streetAddress: 'Via Orfanotrofio 3c',
    city: 'Fossano',
    postalCode: '12045',
    fullAddress: 'Via Orfanotrofio 3c, Fossano',
    phone: null, // Sostituire null con es. '+39 0172 000000'
    phonePlaceholder: 'Numero di telefono in arrivo',
    whatsappUrl: null, // Sostituire null con es. 'https://wa.me/39...'
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Via+Orfanotrofio+3c+Fossano',
    googleReviewUrl: null, // Inserire link diretto Google Review
    bookingUrl: BOOKING_URL_SIMO,
    heroImageUrl: '/src/assets/images/shop_simo_interior_1796685806585.jpg',
    openingHoursPlaceholder: 'Orari in arrivo',
    openingHours: [
      {day: 'Lunedì', hours: 'Orari in arrivo'},
      {day: 'Martedì', hours: 'Orari in arrivo'},
      {day: 'Mercoledì', hours: 'Orari in arrivo'},
      {day: 'Giovedì', hours: 'Orari in arrivo'},
      {day: 'Venerdì', hours: 'Orari in arrivo'},
      {day: 'Sabato', hours: 'Orari in arrivo'},
      {day: 'Domenica', hours: 'Orari in arrivo'},
    ],
    barbers: [
      {id: 'simo', name: 'Simo', role: 'Responsabile e Barbiere'},
      {id: 'simo-staff', name: 'Staff in arrivo', role: 'Barbiere'},
    ],
  },
};

// ============================================================================
// LISTINO SERVIZI E PREZZI (segnaposto da compilare)
// ============================================================================
export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'taglio-uomo',
    name: 'Taglio uomo',
    description:
      'Taglio personalizzato a forbice o macchinetta, rifinitura contorni e styling finale.',
    duration: 'Durata in arrivo',
    price: 'Prezzo in arrivo',
  },
  {
    id: 'barba',
    name: 'Barba',
    description:
      'Regolazione barba, definizione contorni a rasoio e cura della pelle.',
    duration: 'Durata in arrivo',
    price: 'Prezzo in arrivo',
  },
  {
    id: 'taglio-e-barba',
    name: 'Taglio e barba',
    description:
      'Servizio completo per capelli e barba in un unico appuntamento.',
    duration: 'Durata in arrivo',
    price: 'Prezzo in arrivo',
  },
];

// ============================================================================
// GALLERIA LAVORI (sostituire imageUrl con i percorsi reali delle foto)
// ============================================================================
export interface GalleryItem {
  id: string;
  shopId: ShopId;
  title: string;
  category: string;
  imageUrl: string | null;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    shopId: 'hamza',
    title: 'Taglio sfumato — The Barbers Hamza',
    category: 'Taglio uomo',
    imageUrl: '/src/assets/images/work_fade_haircut_1796685807577.jpg',
  },
  {
    id: 'g-2',
    shopId: 'hamza',
    title: 'Rifinitura barba a rasoio — The Barbers Hamza',
    category: 'Barba',
    imageUrl: '/src/assets/images/work_beard_trim_1796685807484.jpg',
  },
  {
    id: 'g-3',
    shopId: 'hamza',
    title: 'Postazione Via Emanuele Filiberto 6b',
    category: 'Negozio',
    imageUrl: '/src/assets/images/shop_hamza_interior_1796685807008.jpg',
  },
  {
    id: 'g-4',
    shopId: 'simo',
    title: 'Interno Via Orfanotrofio 3c',
    category: 'Negozio',
    imageUrl: '/src/assets/images/shop_simo_interior_1796685806585.jpg',
  },
  {
    id: 'g-5',
    shopId: 'simo',
    title: 'Taglio classico — foto reale in arrivo',
    category: 'Taglio uomo',
    imageUrl: null,
  },
  {
    id: 'g-6',
    shopId: 'simo',
    title: 'Taglio e barba — foto reale in arrivo',
    category: 'Taglio e barba',
    imageUrl: null,
  },
];

export const SITE_INFO = {
  brandName: 'The Barbers',
  city: 'Fossano',
};
