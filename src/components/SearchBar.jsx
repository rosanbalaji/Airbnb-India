import { useState, useRef, useEffect } from 'react';
import GuestPicker from './GuestPicker';

const POPULAR_DESTINATIONS = [
  'Goa',
  'Ooty',
  'Manali',
  'Udaipur',
  'Coorg',
  'Munnar',
];

export default function SearchBar({ searchQuery, onSearchChange, onSearchSubmit }) {
  const [activeSection, setActiveSection] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState({
    adults: 0,
    children: 0,
    infants: 0,
    pets: 0,
  });

  const searchBarRef = useRef(null);
  const whereInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target)) {
        setActiveSection(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalGuests =
    guests.adults + guests.children + guests.infants + guests.pets;

  const guestSummary =
    totalGuests === 0
      ? 'Add guests'
      : `${totalGuests} ${totalGuests === 1 ? 'guest' : 'guests'}`;

  const isAnyActive = activeSection !== null;

  const getSectionClass = (sectionName, extraPadding = '') => {
    const isActive = activeSection === sectionName;
    if (isActive) {
      return `relative flex-1 rounded-full bg-white shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-all duration-200 ${extraPadding}`;
    }
    return `relative flex-1 rounded-full transition-all duration-200 ${
      isAnyActive ? 'hover:bg-[#DDDDDD]/80' : 'hover:bg-[#EBEBEB]'
    } ${extraPadding}`;
  };

  const handleActivate = (section) => {
    setActiveSection(section);
    if (section === 'where') {
      setTimeout(() => whereInputRef.current?.focus(), 0);
    }
  };

  const handleSearchClick = (event) => {
    event.stopPropagation();
    setActiveSection(null);
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery);
    }
  };

  return (
    <div ref={searchBarRef} className="relative mx-auto w-full max-w-[850px]">
      <div
        className={`flex items-center rounded-full border transition-colors duration-200 ${
          isAnyActive
            ? 'border-[#DDDDDD] bg-[#EBEBEB]'
            : 'border-[#DDDDDD] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_14px_rgba(0,0,0,0.12)]'
        }`}
      >
        {/* 1. Where */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleActivate('where')}
          onKeyDown={(e) => e.key === 'Enter' && handleActivate('where')}
          className={`${getSectionClass('where', 'min-w-[180px] lg:min-w-[230px] cursor-pointer px-6 py-3')}`}
        >
          <div className="text-left">
            <label
              htmlFor="desktop-where-input"
              className="block cursor-pointer text-xs font-semibold text-[#222222]"
            >
              Where
            </label>
            <input
              id="desktop-where-input"
              ref={whereInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setActiveSection('where')}
              placeholder="Search destinations"
              className="w-full truncate bg-transparent text-sm font-medium text-[#222222] placeholder:font-normal placeholder:text-[#717171] focus:outline-none"
            />
          </div>

          {activeSection === 'where' && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute left-0 top-full mt-3 w-80 rounded-3xl bg-white p-5 shadow-[0_8px_28px_rgba(0,0,0,0.15)] ring-1 ring-black/5 z-50"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#717171]">
                Popular destinations in India
              </p>
              <div className="grid grid-cols-2 gap-2">
                {POPULAR_DESTINATIONS.map((place) => (
                  <button
                    key={place}
                    type="button"
                    onClick={() => {
                      onSearchChange(place);
                      setActiveSection('checkin');
                    }}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-left text-xs font-medium text-[#222222] transition-colors hover:border-[#222222] hover:bg-gray-50"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-[#222222]">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"
                        />
                        <circle cx="12" cy="11" r="2" />
                      </svg>
                    </span>
                    {place}
                  </button>
                ))}
              </div>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="mt-3 text-xs font-semibold text-[#FF385C] hover:underline"
                >
                  Clear destination
                </button>
              )}
            </div>
          )}
        </div>

        {/* Divider */}
        <span
          className={`h-7 w-px shrink-0 bg-gray-300 transition-opacity ${
            activeSection === 'where' || activeSection === 'checkin'
              ? 'opacity-0'
              : 'opacity-100'
          }`}
        />

        {/* 2. Check in */}
        <button
          type="button"
          onClick={() => handleActivate('checkin')}
          className={`${getSectionClass('checkin', 'px-5 py-3 text-left')}`}
        >
          <span className="block text-xs font-semibold text-[#222222]">
            Check in
          </span>
          <span
            className={`block truncate text-sm ${
              checkIn ? 'font-medium text-[#222222]' : 'font-normal text-[#717171]'
            }`}
          >
            {checkIn || 'Add dates'}
          </span>

          {activeSection === 'checkin' && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute left-0 top-full mt-3 w-64 rounded-3xl bg-white p-4 shadow-[0_8px_28px_rgba(0,0,0,0.15)] ring-1 ring-black/5 z-50"
            >
              <label
                htmlFor="checkin-date"
                className="mb-2 block text-xs font-semibold text-[#222222]"
              >
                Select check-in date
              </label>
              <input
                id="checkin-date"
                type="date"
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  setActiveSection('checkout');
                }}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-xs font-medium text-[#222222] focus:border-[#222222] focus:outline-none"
              />
            </div>
          )}
        </button>

        {/* Divider */}
        <span
          className={`h-7 w-px shrink-0 bg-gray-300 transition-opacity ${
            activeSection === 'checkin' || activeSection === 'checkout'
              ? 'opacity-0'
              : 'opacity-100'
          }`}
        />

        {/* 3. Check out */}
        <button
          type="button"
          onClick={() => handleActivate('checkout')}
          className={`${getSectionClass('checkout', 'px-5 py-3 text-left')}`}
        >
          <span className="block text-xs font-semibold text-[#222222]">
            Check out
          </span>
          <span
            className={`block truncate text-sm ${
              checkOut ? 'font-medium text-[#222222]' : 'font-normal text-[#717171]'
            }`}
          >
            {checkOut || 'Add dates'}
          </span>

          {activeSection === 'checkout' && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute left-0 top-full mt-3 w-64 rounded-3xl bg-white p-4 shadow-[0_8px_28px_rgba(0,0,0,0.15)] ring-1 ring-black/5 z-50"
            >
              <label
                htmlFor="checkout-date"
                className="mb-2 block text-xs font-semibold text-[#222222]"
              >
                Select check-out date
              </label>
              <input
                id="checkout-date"
                type="date"
                value={checkOut}
                min={checkIn || undefined}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setActiveSection('who');
                }}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-xs font-medium text-[#222222] focus:border-[#222222] focus:outline-none"
              />
            </div>
          )}
        </button>

        {/* Divider */}
        <span
          className={`h-7 w-px shrink-0 bg-gray-300 transition-opacity ${
            activeSection === 'checkout' || activeSection === 'who'
              ? 'opacity-0'
              : 'opacity-100'
          }`}
        />

        {/* 4. Who + Search Button */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleActivate('who')}
          onKeyDown={(e) => e.key === 'Enter' && handleActivate('who')}
          className={`${getSectionClass('who', 'flex min-w-[180px] lg:min-w-[220px] cursor-pointer items-center justify-between py-2 pl-5 pr-2')}`}
        >
          <div className="min-w-0 pr-2 text-left">
            <span className="block text-xs font-semibold text-[#222222]">
              Who
            </span>
            <span
              className={`block truncate text-sm ${
                totalGuests > 0
                  ? 'font-medium text-[#222222]'
                  : 'font-normal text-[#717171]'
              }`}
            >
              {guestSummary}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSearchClick}
            aria-label="Search stays"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF385C] text-white shadow-sm transition-all duration-200 hover:bg-[#E00B41] active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.75"
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.5-3.5" />
            </svg>
          </button>

          {activeSection === 'who' && (
            <div onClick={(e) => e.stopPropagation()}>
              <GuestPicker guests={guests} onChange={setGuests} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
