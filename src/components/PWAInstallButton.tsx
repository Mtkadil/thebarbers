import {useState} from 'react';
import {Download, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'inline' | 'compact';
}

export function PWAInstallButton({variant = 'inline'}: PWAInstallButtonProps) {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center justify-center gap-2 border border-[#c9ccd3]/60 text-white hover:bg-white hover:text-black transition-colors font-display uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer ${
          variant === 'compact'
            ? 'px-3.5 py-2 text-xs min-h-[44px]'
            : 'px-5 py-3 text-sm min-h-[44px]'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Installa App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 border border-[#c9ccd3]/60 text-white hover:bg-white hover:text-black transition-colors font-display uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer ${
            variant === 'compact'
              ? 'px-3.5 py-2 text-xs min-h-[44px]'
              : 'px-5 py-3 text-sm min-h-[44px]'
          }`}
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Installa su iPhone</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm border border-[#c9ccd3]/45 bg-[#0b0b0e] p-6">
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="ios-install-title"
                  className="font-display uppercase text-xl text-white"
                >
                  Installa The Barbers su iOS
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Chiudi guida installazione"
                  className="p-2 text-[#c9ccd3] hover:text-white min-h-[44px] min-w-[44px] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-4 space-y-2 text-sm text-[#c9ccd3] list-decimal list-inside">
                <li>
                  Tocca il pulsante <strong className="text-white">Condividi</strong> nella barra di Safari.
                </li>
                <li>
                  Scorri e seleziona <strong className="text-white">Aggiungi alla schermata Home</strong>.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full bg-[#d0202f] hover:bg-[#b51a27] py-3 font-display uppercase tracking-wider text-sm text-white min-h-[44px] cursor-pointer"
              >
                Ho capito
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
