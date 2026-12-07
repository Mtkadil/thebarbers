import {
  GalleryItem,
  SERVICES,
  SHOPS,
  ShopData,
  ShopId,
} from '../config/barberConfig';

export interface BookingSelectionState {
  shopId: ShopId;
  serviceId: string;
  barberId: string;
}

export interface SeoMeta {
  title: string;
  description: string;
}

export function resolveInitialBookingState(
  searchString: string,
  shops: Record<ShopId, ShopData> = SHOPS,
): BookingSelectionState {
  const params = new URLSearchParams(searchString);
  const rawShop = params.get('negozio');
  const rawService = params.get('servizio');

  const shopId: ShopId = rawShop === 'simo' ? 'simo' : 'hamza';
  const serviceId = SERVICES.some((s) => s.id === rawService)
    ? (rawService as string)
    : SERVICES[0].id;
  const barberId = shops[shopId].barbers[0].id;

  return {shopId, serviceId, barberId};
}

export function getShopBookingAction(
  shopId: ShopId,
  bookingUrls: Record<ShopId, string>,
): {isExternalReady: boolean; href: string} {
  const url = (bookingUrls[shopId] || '').trim();
  if (url.length > 0) {
    return {isExternalReady: true, href: url};
  }
  return {isExternalReady: false, href: `/prenota?negozio=${shopId}`};
}

export function filterGalleryItems(
  items: GalleryItem[],
  filter: 'all' | ShopId,
): GalleryItem[] {
  if (filter === 'all') {
    return items;
  }
  return items.filter((item) => item.shopId === filter);
}

export function buildLocalBusinessJsonLd(
  shops: Record<ShopId, ShopData> = SHOPS,
  origin = '',
) {
  return Object.values(shops).map((shop) => ({
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    name: shop.name,
    url: origin ? `${origin}/${shop.id}` : `/${shop.id}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: shop.streetAddress,
      addressLocality: shop.city,
      postalCode: shop.postalCode,
      addressCountry: 'IT',
    },
    ...(shop.phone ? {telephone: shop.phone} : {}),
    areaServed: 'Fossano',
  }));
}

export function getSeoMetaForPath(pathname: string): SeoMeta {
  switch (pathname) {
    case '/hamza':
      return {
        title: 'The Barbers Hamza | Barbiere a Fossano — Via Emanuele Filiberto 6b',
        description:
          'The Barbers Hamza, barbiere a Fossano in Via Emanuele Filiberto 6b. Orari, telefono, servizi, barbieri e prenotazione.',
      };
    case '/simo':
      return {
        title: 'The Barbers Simo | Barbiere a Fossano — Via Orfanotrofio 3c',
        description:
          'The Barbers Simo, barbiere a Fossano in Via Orfanotrofio 3c. Orari, telefono, servizi, barbieri e prenotazione.',
      };
    case '/servizi':
      return {
        title: 'Servizi e Prezzi | The Barbers Fossano',
        description:
          'Servizi di barberia a Fossano da The Barbers Hamza e Simo: taglio uomo, barba, taglio e barba.',
      };
    case '/galleria':
      return {
        title: 'Galleria Lavori | The Barbers Fossano',
        description:
          'Foto di tagli uomo, barbe e dei negozi The Barbers Hamza e The Barbers Simo a Fossano.',
      };
    case '/prenota':
      return {
        title: 'Prenota Appuntamento | The Barbers Fossano',
        description:
          'Prenota il tuo taglio o barba a Fossano scegliendo tra The Barbers Hamza e The Barbers Simo.',
      };
    case '/contatti':
      return {
        title: 'Contatti e Sedi | The Barbers Fossano',
        description:
          'Indirizzi, orari e contatti di The Barbers Hamza (Via Emanuele Filiberto 6b) e The Barbers Simo (Via Orfanotrofio 3c) a Fossano.',
      };
    default:
      return {
        title: 'The Barbers | Barbiere a Fossano — Hamza e Simo',
        description:
          'Barbiere a Fossano con due negozi: The Barbers Hamza in Via Emanuele Filiberto 6b e The Barbers Simo in Via Orfanotrofio 3c. Taglio uomo e barba.',
      };
  }
}
