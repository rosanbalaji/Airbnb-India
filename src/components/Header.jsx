import { useState, useRef, useEffect } from 'react';
import ProfileMenu from './ProfileMenu';
import SearchBar from './SearchBar';

const NAV_TABS = [
  { id: 'stays', label: 'Stays' },
  { id: 'experiences', label: 'Experiences' },
];

export default function Header({ searchQuery, onSearchChange, onOpenFilters }) {
  const [activeTab, setActiveTab] = useState('stays');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      {/* Desktop & Tablet Header (>= 768px) */}
      <div className="hidden md:block">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          {/* Top Navigation Row */}
          <div className="flex h-20 items-center justify-between gap-4">
            {/* LEFT: Text logo */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSearchChange('');
              }}
              className="flex shrink-0 items-center gap-1.5 text-[#FF385C] transition-opacity hover:opacity-90"
              aria-label="Airbnb home"
            >
              <svg
                viewBox="0 0 32 32"
                className="h-8 w-8 fill-current"
                aria-hidden="true"
              >
                <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.877 6.478-6.357 6.478-2.224 0-4.556-1.258-6.709-3.386l-.257-.26-.172-.179h-.011l-.176.185c-2.044 2.1-4.267 3.42-6.414 3.615l-.28.019-.267.006C5.377 31 2.5 28.584 2.5 24.522l.005-.469c.026-.928.23-1.768.83-3.244l.216-.524c.966-2.298 6.083-12.989 7.707-16.034C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-2.987 2.21l-.523 1.008c-1.926 3.776-6.06 12.43-7.031 14.692l-.345.836c-.427 1.071-.573 1.655-.605 2.24l-.009.33v.206C4.5 27.395 6.411 29 8.857 29c1.773 0 3.87-1.236 5.831-3.354-2.295-2.938-3.855-6.45-3.855-8.91 0-2.913 1.933-5.386 5.178-5.42 3.223.034 5.156 2.507 5.156 5.42 0 2.456-1.555 5.96-3.855 8.907C19.277 27.766 21.37 29 23.142 29c2.447 0 4.358-1.605 4.358-4.478l-.004-.411c-.019-.672-.17-1.296-.714-2.62l-.248-.6c-1.065-2.478-5.993-12.768-7.538-15.664C18.053 3.539 17.24 3 16 3zm.01 10.316c-2.01.021-3.177 1.514-3.177 3.42 0 1.797 1.18 4.58 2.955 7.044l.21.287.174-.234c1.73-2.385 2.898-5.066 2.989-6.875l.006-.221c0-1.906-1.167-3.4-3.156-3.421h-.001z" />
              </svg>
              <span className="text-[22px] font-bold tracking-tight">Airbnb</span>
            </a>

            {/* CENTER: Stays / Experiences */}
            <nav aria-label="Primary navigation" className="flex items-center gap-6">
              {NAV_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-2 py-2 text-sm transition-colors duration-200 ${
                      isActive
                        ? 'font-semibold text-[#222222]'
                        : 'font-medium text-[#717171] hover:text-[#222222]'
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[#222222] transition-all duration-200 ${
                        isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* RIGHT: Airbnb your home, globe icon, profile button */}
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                className="rounded-full px-3.5 py-2.5 text-sm font-semibold text-[#222222] transition-colors duration-200 hover:bg-gray-100"
              >
                Airbnb your home
              </button>

              <button
                type="button"
                aria-label="Choose language and currency"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#222222] transition-colors duration-200 hover:bg-gray-100"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4.5 w-4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3.6 9h16.8M3.6 15h16.8" />
                  <path d="M12 3a13.5 13.5 0 0 1 0 18 13.5 13.5 0 0 1 0-18Z" />
                </svg>
              </button>

              <div ref={profileRef} className="relative ml-1">
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((prev) => !prev)}
                  aria-expanded={isProfileOpen}
                  aria-haspopup="menu"
                  aria-label="Profile menu"
                  className="flex items-center gap-3 rounded-full border border-[#DDDDDD] bg-white py-1.5 pl-3.5 pr-1.5 transition-shadow duration-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.12)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-[#222222]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#717171] text-white">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.87 0-7 2.01-7 4.5V20h14v-1.5c0-2.49-3.13-4.5-7-4.5Z" />
                    </svg>
                  </span>
                </button>

                <ProfileMenu
                  isOpen={isProfileOpen}
                  onClose={() => setIsProfileOpen(false)}
                />
              </div>
            </div>
          </div>

          {/* Search Bar Row */}
          <div className="pb-5 pt-1">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={onSearchChange}
            />
          </div>
        </div>
      </div>

      {/* Mobile Header (< 768px) */}
      <div className="px-4 py-3 md:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen((prev) => !prev)}
            className="flex flex-1 items-center gap-3.5 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-left shadow-[0_3px_12px_rgba(0,0,0,0.1)] transition-shadow active:scale-[0.99]"
            aria-label="Search destinations"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4.5 w-4.5 shrink-0 text-[#222222]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.5-3.5" />
            </svg>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#222222]">
                {searchQuery ? searchQuery : 'Where to?'}
              </p>
              <p className="truncate text-xs text-[#717171]">
                Anywhere · Any week · Add guests
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenFilters}
            aria-label="Filters"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white text-[#222222] transition-colors hover:bg-gray-50"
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
          </button>
        </div>

        {isMobileSearchOpen && (
          <div className="mt-3 rounded-2xl border border-gray-200 bg-gray-50 p-3">
            <label
              htmlFor="mobile-search-input"
              className="mb-1.5 block text-xs font-semibold text-[#222222]"
            >
              Search Indian destinations
            </label>
            <div className="flex items-center gap-2">
              <input
                id="mobile-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Try Goa, Ooty, Manali, Udaipur..."
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-[#222222] focus:border-[#222222] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="shrink-0 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#222222] ring-1 ring-gray-300"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen(false)}
                className="shrink-0 rounded-xl bg-[#FF385C] px-3.5 py-2 text-xs font-semibold text-white"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
