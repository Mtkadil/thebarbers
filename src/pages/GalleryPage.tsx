import {useState} from 'react';
import {GALLERY_ITEMS, ShopId} from '../config/barberConfig';
import {PlaceholderMedia} from '../components/PlaceholderMedia';
import {usePageSeo} from '../hooks/usePageSeo';
import {filterGalleryItems} from '../utils/bookingLogic';

type FilterValue = 'all' | ShopId;

export function GalleryPage() {
  usePageSeo('/galleria');
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleItems = filterGalleryItems(GALLERY_ITEMS, filter);

  const buttons: {value: FilterValue; label: string}[] = [
    {value: 'all', label: 'Tutte le sedi'},
    {value: 'hamza', label: 'The Barbers Hamza'},
    {value: 'simo', label: 'The Barbers Simo'},
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f55c8]">
        Portfolio · Fossano
      </p>
      <h1 className="font-display text-3xl sm:text-5xl text-white mt-1.5">
        Galleria dei lavori
      </h1>
      <p className="text-[#c9ccd3] mt-3 max-w-xl">
        Tagli uomo, barbe e gli spazi delle nostre due sedi a Fossano.
      </p>

      <div
        className="mt-8 flex flex-wrap gap-2.5"
        role="group"
        aria-label="Filtra galleria per sede"
      >
        {buttons.map((btn) => {
          const active = filter === btn.value;
          return (
            <button
              key={btn.value}
              type="button"
              onClick={() => setFilter(btn.value)}
              aria-pressed={active}
              className={`min-h-[44px] px-5 py-2.5 font-display uppercase text-sm tracking-wider border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-[#c9ccd3] border-[#c9ccd3]/40 hover:text-white hover:border-[#c9ccd3]'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      <div
        className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        data-testid="gallery-grid"
      >
        {visibleItems.map((item) => (
          <figure key={item.id} className="space-y-2.5">
            <PlaceholderMedia label={item.title} imageUrl={item.imageUrl} />
            <figcaption className="flex items-center justify-between gap-2 text-xs text-[#c9ccd3]">
              <span>{item.category}</span>
              <span className="font-display uppercase tracking-wider text-white">
                {item.shopId === 'hamza' ? 'Hamza' : 'Simo'}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
