import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 border border-[#c9ccd3]/60 bg-[#0b0b0e] px-3.5 py-2 text-xs text-white"
    >
      <WifiOff className="w-4 h-4 text-[#d0202f] shrink-0" aria-hidden="true" />
      <span>Modalità offline: visualizzi la versione salvata</span>
    </div>
  );
}
