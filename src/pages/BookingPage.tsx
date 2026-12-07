import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ExternalLink} from 'lucide-react';
import {
  BOOKING_URL_HAMZA,
  BOOKING_URL_SIMO,
  SERVICES,
  SHOPS,
  ShopId,
} from '../config/barberConfig';
import {usePageSeo} from '../hooks/usePageSeo';
import {
  getShopBookingAction,
  resolveInitialBookingState,
} from '../utils/bookingLogic';

export function BookingPage() {
  usePageSeo('/prenota');

  const [searchParams] = useSearchParams();
  const initial = resolveInitialBookingState(searchParams.toString());

  const [selectedShop, setSelectedShop] = useState<ShopId>(initial.shopId);
  const [selectedService, setSelectedService] = useState<string>(initial.serviceId);
  const [selectedBarberId, setSelectedBarberId] = useState<string>(initial.barberId);

  const shop = SHOPS[selectedShop];
  const serviceObj =
    SERVICES.find((s) => s.id === selectedService) ?? SERVICES[0];
  const barberObj =
    shop.barbers.find((b) => b.id === selectedBarberId) ?? shop.barbers[0];

  const bookingAction = getShopBookingAction(selectedShop, {
    hamza: BOOKING_URL_HAMZA,
    simo: BOOKING_URL_SIMO,
  });

  const handleShopChange = (id: ShopId) => {
    setSelectedShop(id);
    setSelectedBarberId(SHOPS[id].barbers[0].id);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f55c8]">
        Prenotazione online
      </p>
      <h1 className="font-display text-3xl sm:text-5xl text-white mt-1.5">
        Prenota il tuo posto
      </h1>
      <p className="text-[#c9ccd3] mt-3 text-base">
        Scegli il negozio, il servizio e il barbiere, poi procedi alla scelta di giorno e ora.
      </p>

      <div className="mt-10 space-y-8">
        {/* 1. SCELTA DEL NEGOZIO */}
        <fieldset className="border border-[#c9ccd3]/30 p-5 sm:p-6">
          <legend className="px-2 font-display uppercase text-lg text-white">
            1. Scegli il negozio
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            {(['hamza', 'simo'] as ShopId[]).map((id) => {
              const item = SHOPS[id];
              const active = selectedShop === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleShopChange(id)}
                  aria-pressed={active}
                  className={`min-h-[68px] text-left p-4 border cursor-pointer transition-colors ${
                    active
                      ? 'border-[#d0202f] bg-[#0b0b0e]'
                      : 'border-[#c9ccd3]/30 hover:border-[#c9ccd3]'
                  }`}
                >
                  <span className="font-display uppercase text-xl text-white block">
                    {item.name}
                  </span>
                  <span className="text-sm text-[#c9ccd3] mt-1 block">
                    {item.fullAddress}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 2. SERVIZIO E BARBIERE */}
        <fieldset className="border border-[#c9ccd3]/30 p-5 sm:p-6 space-y-6">
          <legend className="px-2 font-display uppercase text-lg text-white">
            2. Servizio e barbiere
          </legend>

          <div>
            <p className="text-sm text-[#c9ccd3] mb-2.5">Servizio</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SERVICES.map((srv) => {
                const active = selectedService === srv.id;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedService(srv.id)}
                    aria-pressed={active}
                    className={`min-h-[64px] p-4 text-left border cursor-pointer transition-colors ${
                      active
                        ? 'border-[#d0202f] bg-[#0b0b0e]'
                        : 'border-[#c9ccd3]/30 hover:border-[#c9ccd3]'
                    }`}
                  >
                    <span className="font-display uppercase text-base text-white block">
                      {srv.name}
                    </span>
                    <span className="text-xs text-[#c9ccd3] mt-1 block tabular-nums">
                      {srv.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm text-[#c9ccd3] mb-2.5">
              Barbiere ({shop.signature})
            </p>
            <div className="flex flex-wrap gap-3">
              {shop.barbers.map((barber) => {
                const active = selectedBarberId === barber.id;
                return (
                  <button
                    key={barber.id}
                    type="button"
                    onClick={() => setSelectedBarberId(barber.id)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-4 py-2.5 border text-sm cursor-pointer transition-colors ${
                      active
                        ? 'border-[#d0202f] bg-[#0b0b0e] text-white'
                        : 'border-[#c9ccd3]/30 text-[#c9ccd3] hover:text-white hover:border-[#c9ccd3]'
                    }`}
                  >
                    {barber.name}
                  </button>
                );
              })}
            </div>
          </div>
        </fieldset>

        {/* 3. GIORNO E ORA */}
        <section className="border border-[#c9ccd3]/30 p-6 bg-[#0b0b0e]">
          <h2 className="font-display uppercase text-xl text-white">
            3. Giorno e ora
          </h2>
          <p className="text-sm sm:text-base text-[#c9ccd3] mt-2" data-testid="booking-summary">
            Riepilogo: <strong className="text-white">{shop.name}</strong> —{' '}
            {serviceObj.name} con {barberObj.name}.
          </p>

          <div className="mt-6">
            {bookingAction.isExternalReady ? (
              <a
                href={bookingAction.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-7 py-3.5 inline-flex items-center justify-center gap-2 bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase tracking-wider text-sm text-white whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Scegli giorno e ora da {shop.signature}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled
                  className="min-h-[48px] px-6 py-3 bg-[#d0202f]/60 font-display uppercase tracking-wider text-sm text-white/85 cursor-not-allowed"
                >
                  Link prenotazione {shop.signature} in arrivo
                </button>
                <p className="text-xs text-[#c9ccd3]">
                  Inserire l’indirizzo della piattaforma esterna nella costante{' '}
                  <code className="text-white">
                    {selectedShop === 'hamza' ? 'BOOKING_URL_HAMZA' : 'BOOKING_URL_SIMO'}
                  </code>{' '}
                  in cima a <code className="text-white">src/config/barberConfig.ts</code>.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
