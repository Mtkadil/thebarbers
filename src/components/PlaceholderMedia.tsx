import {useState} from 'react';
import {Camera} from 'lucide-react';

interface PlaceholderMediaProps {
  label: string;
  imageUrl?: string | null;
  aspect?: 'video' | 'square';
  className?: string;
}

export function PlaceholderMedia({
  label,
  imageUrl,
  aspect = 'square',
  className = '',
}: PlaceholderMediaProps) {
  const [hasError, setHasError] = useState(false);
  const ratioClass = aspect === 'video' ? 'aspect-video' : 'aspect-square';

  if (imageUrl && !hasError) {
    return (
      <div
        className={`${ratioClass} w-full overflow-hidden border border-[#c9ccd3]/30 bg-[#0b0b0e] ${className}`}
      >
        <img
          src={imageUrl}
          alt={label}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`${ratioClass} w-full border border-dashed border-[#c9ccd3]/40 bg-[#0b0b0e] flex flex-col items-center justify-center p-5 text-center ${className}`}
    >
      <Camera className="w-5 h-5 text-[#2f55c8] mb-2" aria-hidden="true" />
      <p className="font-display uppercase text-xs tracking-[0.16em] text-[#c9ccd3]">
        Spazio Foto
      </p>
      <p className="text-xs sm:text-sm text-[#c9ccd3]/90 mt-1 max-w-[22ch]">
        {label}
      </p>
    </div>
  );
}
