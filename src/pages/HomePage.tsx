import {Link} from 'react-router-dom';
import {MapPin, ExternalLink, ArrowRight} from 'lucide-react';
import {TheBarbersLogo} from '../components/TheBarbersLogo';
import {PlaceholderMedia} from '../components/PlaceholderMedia';
import {PWAInstallButton} from '../components/PWAInstallButton';
import {BOOKING_URL_HAMZA, BOOKING_URL_SIMO, SERVICES, SHOPS} from '../config/barberConfig';
import {usePageSeo} from '../hooks/usePageSeo';
import {getShopBookingAction} from '../utils/bookingLogic';

export function HomePage() {
  usePageSeo('/');

  const shopList = [SHOPS.hamza, SHOPS.simo];
  const bookingUrls = {hamza: BOOKING_URL_HAMZA, simo: BOOKING_URL_SIMO};

  return (
    <div>
      {/* HERO */}
      <section className="border-b border-[#c9ccd3]/20 px-4 sm:px-6 py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <TheBarbersLogo size="hero" />

          <h1
            className="mt-9 font-display font-bold text-white tracking-tight max-w-2xl"
            style={{
              fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)',
              textWrap: 'balance',
            }}
          >
            Il tuo barbiere a Fossano. Due sedi, stessa precisione.
          </h1>

          <p className="mt-4 max-w-xl text-base sm:text-lg text-[#c9ccd3] leading-relaxed">
            Taglio uomo, barba e cura dei dettagli. Scegli la tua sede tra The Barbers Hamza e The Barbers Simo.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center w-full sm:w-auto gap-3.5">
            <Link
              to="/prenota"
              className="w-full sm:w-auto min-h-[48px] px-8 py-3 inline-flex items-center justify-center bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase tracking-wider text-base text-white whitespace-nowrap shrink-0 transition-colors"
            >
              Prenota ora
            </Link>
            <a
              href="#scegli-negozio"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 inline-flex items-center justify-center border border-[#c9ccd3]/65 font-display uppercase tracking-wider text-base text-white hover:bg-white hover:text-black whitespace-nowrap shrink-0 transition-colors"
            >
              Scegli il negozio
            </a>
            <PWAInstallButton />
          </div>
        </div>
      </section>

      {/* SCELTA DEL NEGOZIO */}
      <section id="scegli-negozio" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f55c8]">
            Fossano · Due sedi
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-white mt-1.5">
            Scegli il tuo negozio
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {shopList.map((shop) => {
            const booking = getShopBookingAction(shop.id, bookingUrls);
            return (
              <article
                key={shop.id}
                className="border border-[#c9ccd3]/30 bg-[#0b0b0e] p-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <PlaceholderMedia
                    aspect="video"
                    imageUrl={shop.heroImageUrl}
                    label={`${shop.name} — ${shop.fullAddress}`}
                  />

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl sm:text-3xl text-white">
                      {shop.name}
                    </h3>
                    <span className="font-signature text-3xl text-[#c9ccd3] shrink-0">
                      {shop.signature}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[#c9ccd3] flex items-center gap-2 text-sm sm:text-base">
                    <MapPin className="w-4 h-4 text-[#2f55c8] shrink-0" aria-hidden="true" />
                    <span>{shop.fullAddress}</span>
                  </p>

                  <p className="mt-1.5 text-xs sm:text-sm text-[#c9ccd3]/80">
                    Responsabile: {shop.manager}{' '}
                    <span className="mx-1.5" aria-hidden="true">·</span>{' '}
                    <span>{shop.openingHoursPlaceholder}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#c9ccd3]/20">
                  {booking.isExternalReady ? (
                    <a
                      href={booking.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase text-sm tracking-wider text-white whitespace-nowrap shrink-0 transition-colors"
                    >
                      Prenota
                    </a>
                  ) : (
                    <Link
                      to={booking.href}
                      className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase text-sm tracking-wider text-white whitespace-nowrap shrink-0 transition-colors"
                    >
                      Prenota
                    </Link>
                  )}

                  <Link
                    to={`/${shop.id}`}
                    className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center border border-[#c9ccd3]/65 font-display uppercase text-sm tracking-wider text-white hover:bg-white hover:text-black whitespace-nowrap shrink-0 transition-colors"
                  >
                    Apri scheda
                  </Link>

                  <a
                    href={shop.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-1.5 border border-[#c9ccd3]/30 font-display uppercase text-sm tracking-wider text-[#c9ccd3] hover:text-white hover:border-[#2f55c8] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Mappa</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SERVIZI PRINCIPALI */}
      <section className="border-y border-[#c9ccd3]/20 bg-[#0b0b0e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f55c8]">
                Listino
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-white mt-1.5">
                Servizi in poltrona
              </h2>
            </div>
            <Link
              to="/servizi"
              className="inline-flex items-center gap-2 min-h-[44px] font-display uppercase text-sm tracking-wider text-white underline decoration-[#2f55c8] underline-offset-4 hover:text-[#c9ccd3] whitespace-nowrap shrink-0"
            >
              <span>Vedi tutti i servizi</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#c9ccd3]/20 border-y border-[#c9ccd3]/20">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-xl sm:text-2xl text-white">
                    {`0${idx + 1}. ${service.name}`}
                  </h3>
                  <p className="text-sm sm:text-base text-[#c9ccd3] mt-1.5 max-w-2xl">
                    {service.description}
                  </p>
                </div>
                <span className="font-display uppercase tracking-wider text-sm text-[#c9ccd3] tabular-nums shrink-0">
                  {service.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVITO ALLA RECENSIONE GOOGLE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="border border-[#c9ccd3]/35 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f55c8]">
              Recensioni Google
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-white mt-1.5">
              Sei già stato da noi a Fossano?
            </h2>
            <p className="text-[#c9ccd3] mt-2 text-sm sm:text-base leading-relaxed">
              Lascia una recensione su Google per la sede di Hamza o di Simo: ci aiuta a far conoscere il nostro lavoro in città.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            {shopList.map((shop) =>
              shop.googleReviewUrl ? (
                <a
                  key={shop.id}
                  href={shop.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-3 inline-flex items-center justify-center gap-2 border border-[#c9ccd3] font-display uppercase text-sm tracking-wider text-white hover:bg-white hover:text-black whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Recensione {shop.signature}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={shop.id}
                  className="min-h-[44px] px-5 py-3 inline-flex items-center justify-center border border-dashed border-[#c9ccd3]/40 font-display uppercase text-xs tracking-wider text-[#c9ccd3] whitespace-nowrap shrink-0"
                >
                  Link recensione {shop.signature} in arrivo
                </span>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
