import {useState} from 'react';
import {Link, NavLink, Outlet} from 'react-router-dom';
import {Menu, X} from 'lucide-react';
import {TheBarbersLogo} from './TheBarbersLogo';
import {PWAInstallButton} from './PWAInstallButton';
import {OfflineIndicator} from './OfflineIndicator';
import {SHOPS} from '../config/barberConfig';

const NAV_LINKS = [
  {to: '/hamza', label: 'Hamza'},
  {to: '/simo', label: 'Simo'},
  {to: '/servizi', label: 'Servizi'},
  {to: '/galleria', label: 'Galleria'},
  {to: '/contatti', label: 'Contatti'},
];

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <a
        href="#contenuto-principale"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#d0202f] focus:text-white focus:px-4 focus:py-2.5 focus:font-semibold"
      >
        Vai al contenuto principale
      </a>

      <header className="sticky top-0 z-40 bg-black/95 border-b border-[#c9ccd3]/25 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            aria-label="The Barbers Fossano — Torna alla Home"
            onClick={() => setMenuOpen(false)}
            className="whitespace-nowrap shrink-0 inline-flex items-center"
          >
            <TheBarbersLogo size="header" />
          </Link>

          <nav
            aria-label="Navigazione principale"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({isActive}) =>
                  `font-display uppercase tracking-wider text-sm whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                    isActive
                      ? 'text-white border-[#d0202f]'
                      : 'text-[#c9ccd3] border-transparent hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <Link
              to="/prenota"
              className="bg-[#d0202f] hover:bg-[#b51a27] text-white font-display uppercase tracking-wider text-sm px-5 py-2.5 whitespace-nowrap shrink-0 transition-colors"
            >
              Prenota
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden shrink-0">
            <Link
              to="/prenota"
              onClick={() => setMenuOpen(false)}
              className="bg-[#d0202f] text-white font-display uppercase tracking-wider text-xs px-4 min-h-[44px] inline-flex items-center justify-center whitespace-nowrap shrink-0"
            >
              Prenota
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
              className="border border-[#c9ccd3]/55 min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center text-white cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Menu mobile"
            className="md:hidden border-t border-[#c9ccd3]/25 bg-black px-4 py-4 flex flex-col gap-1"
          >
            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
              className={({isActive}) =>
                `font-display uppercase tracking-wider text-base min-h-[44px] flex items-center border-b border-[#c9ccd3]/15 ${
                  isActive ? 'text-[#d0202f]' : 'text-white'
                }`
              }
            >
              Home
            </NavLink>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({isActive}) =>
                  `font-display uppercase tracking-wider text-base min-h-[44px] flex items-center border-b border-[#c9ccd3]/15 ${
                    isActive ? 'text-[#d0202f]' : 'text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3">
              <PWAInstallButton variant="compact" />
            </div>
          </nav>
        )}
      </header>

      <main id="contenuto-principale" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#c9ccd3]/25 bg-black mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
          <div className="space-y-4">
            <p className="font-display uppercase text-lg tracking-wider text-white">
              The Barbers — Fossano
            </p>
            <p className="text-[#c9ccd3] leading-relaxed max-w-xs">
              Due negozi a Fossano dedicati al taglio uomo e alla cura della barba.
            </p>
            <PWAInstallButton variant="compact" />
          </div>

          <div>
            <p className="font-display uppercase tracking-wider text-white mb-2">
              {SHOPS.hamza.name}
            </p>
            <p className="text-[#c9ccd3]">{SHOPS.hamza.fullAddress}</p>
            <p className="text-[#c9ccd3] mt-1 tabular-nums">
              {SHOPS.hamza.phone ?? SHOPS.hamza.phonePlaceholder}
            </p>
            <Link
              to="/hamza"
              className="inline-flex items-center min-h-[44px] mt-1 text-white underline decoration-[#2f55c8] underline-offset-4 hover:text-[#c9ccd3]"
            >
              Scheda The Barbers Hamza
            </Link>
          </div>

          <div>
            <p className="font-display uppercase tracking-wider text-white mb-2">
              {SHOPS.simo.name}
            </p>
            <p className="text-[#c9ccd3]">{SHOPS.simo.fullAddress}</p>
            <p className="text-[#c9ccd3] mt-1 tabular-nums">
              {SHOPS.simo.phone ?? SHOPS.simo.phonePlaceholder}
            </p>
            <Link
              to="/simo"
              className="inline-flex items-center min-h-[44px] mt-1 text-white underline decoration-[#2f55c8] underline-offset-4 hover:text-[#c9ccd3]"
            >
              Scheda The Barbers Simo
            </Link>
          </div>
        </div>

        <div className="border-t border-[#c9ccd3]/15 py-5 px-4 text-center text-xs text-[#c9ccd3]">
          © {new Date().getFullYear()} The Barbers Fossano — Hamza e Simo
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
