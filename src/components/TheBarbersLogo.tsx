import {BarberPole} from './BarberPole';

interface TheBarbersLogoProps {
  signature?: 'Hamza' | 'Simo';
  size?: 'header' | 'hero';
}

export function TheBarbersLogo({signature, size = 'header'}: TheBarbersLogoProps) {
  const isHero = size === 'hero';

  return (
    <span
      className={`inline-flex items-center select-none ${
        isHero ? 'gap-4 sm:gap-6' : 'gap-2.5'
      }`}
    >
      <BarberPole size={isHero ? 'lg' : 'sm'} />

      <span className="flex flex-col items-center text-center leading-none">
        <span
          className={`font-display uppercase tracking-[0.2em] text-[#c9ccd3] ${
            isHero ? 'text-xs sm:text-sm mb-1' : 'text-[9px] mb-0.5'
          }`}
        >
          THE
        </span>

        <span
          className={`font-display font-bold uppercase tracking-[0.06em] text-white inline-flex items-baseline whitespace-nowrap ${
            isHero ? 'text-4xl sm:text-6xl md:text-7xl' : 'text-lg sm:text-xl'
          }`}
        >
          <span>B</span>
          {/* Rasoio a mano libera al posto della lettera A */}
          <svg
            viewBox="0 0 36 44"
            className="w-[0.72em] h-[0.94em] mx-[0.04em] self-center shrink-0"
            fill="none"
            aria-label="A"
            role="img"
          >
            <path d="M6 40 L18 4 L21 5 L12 40 Z" fill="#ffffff" />
            <path d="M18 4 L30 40 L25 40 L16 8 Z" fill="#c9ccd3" />
            <rect x="10" y="25" width="16" height="3.2" fill="#d0202f" />
            <circle cx="18" cy="5.5" r="2.2" fill="#2f55c8" />
          </svg>
          <span>RBERS</span>
        </span>

        {signature && (
          <span
            className={`font-signature text-[#c9ccd3] leading-none ${
              isHero ? 'text-3xl sm:text-4xl mt-1' : 'text-xl mt-0.5'
            }`}
          >
            {signature}
          </span>
        )}
      </span>

      <BarberPole size={isHero ? 'lg' : 'sm'} />
    </span>
  );
}
