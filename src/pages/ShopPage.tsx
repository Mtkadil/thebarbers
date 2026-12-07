import {Link} from 'react-router-dom';
import {ExternalLink, MapPin, Phone} from 'lucide-react';
import {TheBarbersLogo} from '../components/TheBarbersLogo';
import {PlaceholderMedia} from '../components/PlaceholderMedia';
import {
  BOOKING_URL_HAMZA,
  BOOKING_URL_SIMO,
  GALLERY_ITEMS,
  SERVICES,
  SHOPS,
  ShopId,
} from '../config/barberConfig';
import {usePageSeo} from '../hooks/usePageSeo';
import {filterGalleryItems, getShopBookingAction} from '../utils/bookingLogic';

interface ShopPageProps {
  shopId: ShopId;
}

export function ShopPage({shopId}: ShopPageProps) {
  usePageSeo(`/${shopId}`);

  const shop = SHOPS[shopId];
  const shopGallery = filterGalleryItems(GALLERY_ITEMS, shopId);
  const booking = getShopBookingAction(shopId, {
    hamza: BOOKING_URL_HAMZA,
    simo: BOOKING_URL_SIMO,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-16">
      {/* TESTATA NEGOZIO */}
      <section className="border-b border-[#c9ccd3]/25 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <TheBarbersLogo signature={shop.signature} size="header" />

          <div>
            <h1 className="font-display text-3xl sm:text-5xl text-white">
              {shop.name}
            </h1>
            <p className="text-[#c9ccd3] text-lg mt-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#2f55c8] shrink-0" aria-hidden="true" />
              <span>{shop.fullAddress}</span>
            </p>
            <p className="text-sm text-[#c9ccd3] mt-1.5">
              Responsabile: <strong className="text-white font-medium">{shop.manager}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {booking.isExternalReady ? (
              <a
                href={booking.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-7 py-3 inline-flex items-center justify-center bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase tracking-wider text-sm text-white whitespace-nowrap shrink-0 transition-colors"
              >
                Prenota da {shop.signature}
              </a>
            ) : (
              <Link
                to={booking.href}
                className="min-h-[48px] px-7 py-3 inline-flex items-center justify-center bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase tracking-wider text-sm text-white whitespace-nowrap shrink-0 transition-colors"
              >
                Prenota da {shop.signature}
              </Link>
            )}

            <a
              href={shop.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 border border-[#c9ccd3]/65 font-display uppercase tracking-wider text-sm text-white hover:bg-white hover:text-black whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Apri su Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <PlaceholderMedia
            aspect="video"
            imageUrl={shop.heroImageUrl}
            label={`${shop.name} — ${shop.fullAddress}`}
          />
        </div>
      </section>

      {/* INDIRIZZO, TELEFONO E ORARI */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <div className="border border-[#c9ccd3]/30 bg-[#0b0b0e] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-white">
              Dove siamo e contatti
            </h2>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2f55c8]">
                Indirizzo
              </p>
              <p className="text-white mt-1.5 text-base">{shop.fullAddress}</p>
              <a
                href={shop.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] mt-1 text-sm text-[#c9ccd3] underline decoration-[#2f55c8] underline-offset-4 hover:text-white"
              >
                <span>Indicazioni stradali su Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2f55c8]">
                Telefono
              </p>
              {shop.phone ? (
                <a
                  href={`tel:${shop.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 min-h-[44px] mt-1 text-white underline underline-offset-4 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#c9ccd3]" aria-hidden="true" />
                  <span>{shop.phone}</span>
                </a>
              ) : (
                <p className="text-[#c9ccd3] mt-1.5">{shop.phonePlaceholder}</p>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#c9ccd3]/20 text-xs text-[#c9ccd3]">
            Fossano · {shop.name}
          </div>
        </div>

        <div className="border border-[#c9ccd3]/30 bg-[#0b0b0e] p-6 sm:p-8">
          <h2 className="font-display text-2xl text-white mb-4">Orari</h2>
          <dl className="divide-y divide-[#c9ccd3]/20 text-sm">
            {shop.openingHours.map((row) => (
              <div
                key={row.day}
                className="py-3 flex items-center justify-between gap-4"
              >
                <dt className="text-white font-medium">{row.day}</dt>
                <dd className="text-[#c9ccd3] tabular-nums">{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* BARBIERI */}
      <section>
        <h2 className="font-display text-2xl sm:text-3xl text-white mb-6">
          Barbieri — Sede {shop.signature}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {shop.barbers.map((barber) => (
            <div
              key={barber.id}
              className="border border-[#c9ccd3]/30 bg-[#0b0b0e] p-6 flex items-center gap-5"
            >
              <div
                className="w-16 h-16 shrink-0 border border-[#c9ccd3]/45 bg-black flex items-center justify-center font-display text-xl text-white"
                aria-hidden="true"
              >
                {barber.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="font-display text-xl text-white">{barber.name}</h3>
                <p className="text-sm text-[#c9ccd3] mt-1">{barber.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVIZI */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <h2 className="font-display text-2xl sm:text-3xl text-white">
            Servizi disponibili
          </h2>
          <Link
            to="/servizi"
            className="min-h-[44px] inline-flex items-center text-sm font-display uppercase tracking-wider text-[#c9ccd3] underline decoration-[#2f55c8] underline-offset-4 hover:text-white"
          >
            Listino completo
          </Link>
        </div>

        <div className="divide-y divide-[#c9ccd3]/20 border-y border-[#c9ccd3]/20">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <h3 className="font-display text-xl text-white">{service.name}</h3>
                <p className="text-sm text-[#c9ccd3] mt-1">{service.description}</p>
              </div>
              <span className="font-display uppercase text-sm text-[#c9ccd3] tabular-nums shrink-0">
                {service.price}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERIA DEL NEGOZIO */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <h2 className="font-display text-2xl sm:text-3xl text-white">
            Galleria — {shop.name}
          </h2>
          <Link
            to="/galleria"
            className="min-h-[44px] inline-flex items-center text-sm font-display uppercase tracking-wider text-[#c9ccd3] underline decoration-[#2f55c8] underline-offset-4 hover:text-white"
          >
            Vedi tutta la galleria
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {shopGallery.map((item) => (
            <figure key={item.id} className="space-y-2">
              <PlaceholderMedia label={item.title} imageUrl={item.imageUrl} />
              <figcaption className="flex items-center justify-between gap-2 text-xs text-[#c9ccd3]">
                <span>{item.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-display uppercase tracking-wider">
                  {shop.signature}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
