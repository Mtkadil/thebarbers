import {Link} from 'react-router-dom';
import {ExternalLink, MapPin, Phone} from 'lucide-react';
import {BOOKING_URL_HAMZA, BOOKING_URL_SIMO, SHOPS} from '../config/barberConfig';
import {usePageSeo} from '../hooks/usePageSeo';
import {getShopBookingAction} from '../utils/bookingLogic';

export function ContactPage() {
  usePageSeo('/contatti');

  const shops = [SHOPS.hamza, SHOPS.simo];
  const bookingUrls = {hamza: BOOKING_URL_HAMZA, simo: BOOKING_URL_SIMO};

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f55c8]">
        Fossano · Due negozi
      </p>
      <h1 className="font-display text-3xl sm:text-5xl text-white mt-1.5">
        Contatti e sedi
      </h1>
      <p className="text-[#c9ccd3] mt-3 max-w-xl">
        Tutti i riferimenti dei nostri due negozi a Fossano.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {shops.map((shop) => {
          const booking = getShopBookingAction(shop.id, bookingUrls);
          return (
            <article
              key={shop.id}
              className="border border-[#c9ccd3]/35 bg-[#0b0b0e] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-baseline justify-between border-b border-[#c9ccd3]/20 pb-3">
                  <h2 className="font-display text-2xl sm:text-3xl text-white">
                    {shop.name}
                  </h2>
                  <span className="font-signature text-3xl text-[#c9ccd3]">
                    {shop.signature}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2f55c8]">
                    Indirizzo
                  </p>
                  <p className="text-white mt-1.5 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#2f55c8] shrink-0" aria-hidden="true" />
                    <span>{shop.fullAddress}</span>
                  </p>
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

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#2f55c8]">
                    Orari
                  </p>
                  <p className="text-[#c9ccd3] mt-1.5">{shop.openingHoursPlaceholder}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#c9ccd3]/20 flex flex-wrap gap-3">
                {booking.isExternalReady ? (
                  <a
                    href={booking.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase text-xs tracking-wider text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    Prenota
                  </a>
                ) : (
                  <Link
                    to={booking.href}
                    className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase text-xs tracking-wider text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    Prenota
                  </Link>
                )}

                <a
                  href={shop.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-1.5 border border-[#c9ccd3]/65 font-display uppercase text-xs tracking-wider text-white hover:bg-white hover:text-black whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <Link
                  to={`/${shop.id}`}
                  className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center border border-[#c9ccd3]/35 font-display uppercase text-xs tracking-wider text-[#c9ccd3] hover:text-white whitespace-nowrap shrink-0 transition-colors"
                >
                  Pagina negozio
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
