import {Link} from 'react-router-dom';
import {SERVICES} from '../config/barberConfig';
import {usePageSeo} from '../hooks/usePageSeo';

export function ServicesPage() {
  usePageSeo('/servizi');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f55c8]">
        The Barbers Fossano
      </p>
      <h1 className="font-display text-3xl sm:text-5xl text-white mt-1.5">
        Servizi e prezzi
      </h1>
      <p className="text-[#c9ccd3] mt-3 max-w-2xl text-base leading-relaxed">
        Tutti i servizi sono disponibili in entrambe le sedi: The Barbers Hamza (Via Emanuele Filiberto 6b) e The Barbers Simo (Via Orfanotrofio 3c).
      </p>

      <div className="mt-10 divide-y divide-[#c9ccd3]/25 border-y border-[#c9ccd3]/25">
        {SERVICES.map((service, idx) => (
          <article
            key={service.id}
            className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-white">
                {`0${idx + 1}. ${service.name}`}
              </h2>
              <p className="text-[#c9ccd3] mt-2 text-sm sm:text-base max-w-xl">
                {service.description}
              </p>
              <p className="text-xs text-[#c9ccd3]/80 mt-2.5 tabular-nums">
                {service.duration}
              </p>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
              <span className="font-display uppercase text-base text-white border border-[#c9ccd3]/35 px-4 py-2 tabular-nums">
                {service.price}
              </span>
              <Link
                to={`/prenota?servizio=${service.id}`}
                className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center bg-[#d0202f] hover:bg-[#b51a27] font-display uppercase text-xs tracking-wider text-white whitespace-nowrap shrink-0 transition-colors"
              >
                Prenota servizio
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
