import { useRef } from 'react';
import { categories } from '../data/categories';

function CategoryIcon({ name }) {
  const props = {
    viewBox: '0 0 24 24',
    className: 'h-6 w-6',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.6',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'all':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
        </svg>
      );
    case 'trending':
      return (
        <svg {...props}>
          <path d="M12 3c.5 3-2 4.5-2 7.5 0 1.4 1 2.5 2.5 2.5 1.8 0 2.5-1.5 2.5-3 2 1.5 3 4 3 6a6 6 0 1 1-12 0c0-4 3-7 6-13Z" />
        </svg>
      );
    case 'beach':
      return (
        <svg {...props}>
          <path d="M12 12V20" />
          <path d="M4 12a8 8 0 0 1 16 0Z" />
          <path d="M2 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
        </svg>
      );
    case 'cabins':
      return (
        <svg {...props}>
          <path d="M3 11 12 4l9 7" />
          <path d="M5 10v10h14V10" />
          <path d="M10 20v-6h4v6" />
        </svg>
      );
    case 'pools':
      return (
        <svg {...props}>
          <path d="M7 15V6a2 2 0 0 1 4 0" />
          <path d="M15 15V6a2 2 0 0 1 4 0" />
          <path d="M7 10h8" />
          <path d="M3 19c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0" />
        </svg>
      );
    case 'countryside':
      return (
        <svg {...props}>
          <path d="M3 18c4-4 8-4 12 0" />
          <path d="M11 18c3-3 7-3 10 0" />
          <circle cx="17" cy="7" r="2.5" />
          <path d="M6 15V9m-2.5 2.5L6 9l2.5 2.5" />
        </svg>
      );
    case 'mountains':
      return (
        <svg {...props}>
          <path d="m3 19 6.5-11 4.5 7 3-4.5L21 19H3Z" />
        </svg>
      );
    case 'tropical':
      return (
        <svg {...props}>
          <path d="M12 20v-9" />
          <path d="M12 11c-2-3-5-4-8-3 2-3 6-4 8-1 2-3 6-2 8 1-3-1-6 0-8 3Z" />
          <path d="M12 11c-3-1-5 1-6 4M12 11c3-1 5 1 6 4" />
        </svg>
      );
    case 'views':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 16 5-5 4 4 3-3 4 4" />
          <circle cx="9" cy="9" r="1.5" />
        </svg>
      );
    case 'lakefront':
      return (
        <svg {...props}>
          <path d="M3 15c2-1 4-1 6 0s4 1 6 0 4-1 6 0" />
          <path d="M3 19c2-1 4-1 6 0s4 1 6 0 4-1 6 0" />
          <path d="M8 12l4-6 4 6" />
        </svg>
      );
    case 'farms':
      return (
        <svg {...props}>
          <path d="M4 20v-8l8-5 8 5v8H4Z" />
          <path d="M9 20v-6h6v6" />
          <path d="M12 7v4" />
        </svg>
      );
    case 'islands':
      return (
        <svg {...props}>
          <path d="M4 17c4-3 12-3 16 0" />
          <path d="M12 15V8" />
          <path d="M12 8c-2-2-5-2-6 0M12 8c2-2 5-2 6 0" />
          <path d="M2 20c3-1 5-1 7 0s4 1 6 0 4-1 7 0" />
        </svg>
      );
    case 'design':
      return (
        <svg {...props}>
          <path d="M5 19h14" />
          <path d="M6 19V8a6 6 0 0 1 12 0v11" />
          <path d="M10 19v-5a2 2 0 0 1 4 0v5" />
        </svg>
      );
    case 'parks':
      return (
        <svg {...props}>
          <path d="M12 3 7 10h3l-4 6h12l-4-6h3L12 3Z" />
          <path d="M12 16v5" />
        </svg>
      );
    case 'luxe':
      return (
        <svg {...props}>
          <path d="M6 4h12l3 5-9 11L3 9l3-5Z" />
          <path d="M3 9h18M9 4l3 5 3-5" />
        </svg>
      );
    case 'popular':
    default:
      return (
        <svg {...props}>
          <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6L3.2 9.4l6.1-.9L12 3Z" />
        </svg>
      );
  }
}

export default function CategoryBar({
  selectedCategory,
  onSelectCategory,
  onOpenFilters,
  activeFilterCount = 0,
}) {
  const scrollContainerRef = useRef(null);

  const handleScroll = (direction) => {
    if (!scrollContainerRef.current) return;
    const distance = direction === 'left' ? -320 : 320;
    scrollContainerRef.current.scrollBy({
      left: distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label="Property categories"
      className="border-b border-gray-100 bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-4 py-3 sm:px-6 lg:px-10">
        {/* Left Scroll Arrow */}
        <button
          type="button"
          onClick={() => handleScroll('left')}
          aria-label="Scroll categories left"
          className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white text-[#222222] shadow-sm transition-all hover:scale-105 hover:shadow-md active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {/* Scrollable Category Items */}
        <div
          ref={scrollContainerRef}
          className="no-scrollbar flex flex-1 items-center gap-6 overflow-x-auto scroll-smooth py-1 md:gap-8"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  onSelectCategory(
                    isSelected && category.id !== 'All' ? 'All' : category.id
                  )
                }
                aria-pressed={isSelected}
                className={`group flex shrink-0 flex-col items-center gap-2 border-b-2 pb-2 pt-1 transition-all duration-200 ${
                  isSelected
                    ? 'border-[#222222] text-[#222222]'
                    : 'border-transparent text-[#717171] hover:border-gray-300 hover:text-[#222222]'
                }`}
              >
                <span className="transition-transform duration-200 group-hover:scale-105">
                  <CategoryIcon name={category.icon} />
                </span>
                <span
                  className={`whitespace-nowrap text-xs ${
                    isSelected ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Scroll Arrow */}
        <button
          type="button"
          onClick={() => handleScroll('right')}
          aria-label="Scroll categories right"
          className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white text-[#222222] shadow-sm transition-all hover:scale-105 hover:shadow-md active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {/* Filters Button */}
        <button
          type="button"
          onClick={onOpenFilters}
          className="hidden md:flex shrink-0 items-center gap-2 rounded-xl border border-[#DDDDDD] bg-white px-4 py-2.5 text-xs font-semibold text-[#222222] transition-all hover:border-[#222222] hover:bg-gray-50 active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              d="M4 6h16M7 12h10M10 18h4"
            />
          </svg>
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#222222] text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>
    </section>
  );
}
