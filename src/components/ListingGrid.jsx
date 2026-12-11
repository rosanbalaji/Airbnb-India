import { useRef } from 'react';
import ListingCard from './ListingCard';

const SECTION_ROWS = [
  {
    id: 'south-india',
    title: 'Popular homes in South India',
    matchLocations: [
      'Ooty',
      'Munnar',
      'Coorg',
      'Kodaikanal',
      'Pondicherry',
      'Wayanad',
      'Alleppey',
      'Kovalam',
    ],
  },
  {
    id: 'coastal-escapes',
    title: 'Available in Goa & Coastal Escapes',
    matchLocations: [
      'Goa',
      'Havelock Island',
      'Pondicherry',
      'Alleppey',
      'Kovalam',
      'Lonavala',
    ],
  },
  {
    id: 'mountains-heritage',
    title: 'Stay in the Mountains & Heritage Retreats',
    matchLocations: [
      'Manali',
      'Udaipur',
      'Jaipur',
      'Rishikesh',
      'Jim Corbett',
      'Ooty',
      'Kodaikanal',
    ],
  },
  {
    id: 'guest-favourites',
    title: 'Guest favourites across India',
    matchFn: (item) => item.badge === 'Guest favourite' || item.rating >= 4.9,
  },
];

function ListingRow({ title, items, onToggleWishlist, onSelectSection }) {
  const rowRef = useRef(null);

  if (items.length === 0) return null;

  const scrollRow = (direction) => {
    if (!rowRef.current) return;
    const delta = direction === 'left' ? -520 : 520;
    rowRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectSection && onSelectSection(title, items)}
          className="group inline-flex items-center gap-1.5 text-left"
        >
          <h2 className="text-lg font-bold tracking-tight text-[#222222] sm:text-[22px]">
            {title}
          </h2>
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-[#222222] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-gray-200"
          >
            ›
          </span>
        </button>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollRow('left')}
            aria-label={`Scroll ${title} left`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-[#222222] transition-all hover:scale-105 hover:border-[#222222] active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollRow('right')}
            aria-label={`Scroll ${title} right`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-[#222222] transition-all hover:scale-105 hover:border-[#222222] active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 sm:gap-5"
      >
        {items.map((listing) => (
          <div
            key={`${title}-${listing.id}`}
            className="w-[74%] shrink-0 snap-start sm:w-[46%] md:w-[31%] lg:w-[23.5%] xl:w-[18.8%]"
          >
            <ListingCard
              listing={listing}
              onToggleWishlist={onToggleWishlist}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ListingGrid({
  listings,
  isGrouped = false,
  onResetFilters,
  onToggleWishlist,
  onToggleGridMode,
}) {
  if (listings.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-16 text-center sm:px-6 lg:px-10">
        <p className="text-lg font-semibold text-[#222222]">
          No exact matches found
        </p>
        <p className="mt-1.5 text-sm text-[#717171]">
          Try changing your category or clearing your search destination.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 rounded-xl bg-[#222222] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black"
        >
          Show all stays
        </button>
      </div>
    );
  }

  if (isGrouped) {
    const sections = SECTION_ROWS.map((section) => {
      const items = section.matchFn
        ? listings.filter(section.matchFn)
        : listings.filter((item) =>
            section.matchLocations.some((place) =>
              item.location.toLowerCase().includes(place.toLowerCase())
            )
          );
      return { ...section, items };
    }).filter((s) => s.items.length > 0);

    return (
      <section
        aria-label="Curated stays across India"
        className="mx-auto max-w-[1440px] space-y-10 px-4 py-6 sm:px-6 lg:px-10"
      >
        {sections.map((section) => (
          <ListingRow
            key={section.id}
            title={section.title}
            items={section.items}
            onToggleWishlist={onToggleWishlist}
            onSelectSection={onToggleGridMode}
          />
        ))}
      </section>
    );
  }

  return (
    <section
      aria-label="Available stays"
      className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10"
    >
      <div className="grid grid-cols-1 gap-x-6 gap-y-9 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {listings.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            onToggleWishlist={onToggleWishlist}
          />
        ))}
      </div>
    </section>
  );
}
