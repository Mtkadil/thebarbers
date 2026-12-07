interface BarberPoleProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export function BarberPole({size = 'sm', className = ''}: BarberPoleProps) {
  const dimensions =
    size === 'lg'
      ? {wrapper: 'w-5 h-28 sm:w-6 sm:h-36', cap: 'h-2.5'}
      : {wrapper: 'w-2.5 h-10', cap: 'h-1.5'};

  return (
    <span
      className={`inline-flex flex-col items-center shrink-0 ${className}`}
      aria-hidden="true"
    >
      <span className={`w-full ${dimensions.cap} bg-[#c9ccd3] rounded-t-xs block`} />
      <span
        className={`${dimensions.wrapper} border-x border-[#c9ccd3] barber-pole-stripes overflow-hidden block`}
      />
      <span className={`w-full ${dimensions.cap} bg-[#c9ccd3] rounded-b-xs block`} />
    </span>
  );
}
