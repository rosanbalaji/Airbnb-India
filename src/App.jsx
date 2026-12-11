import { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import ListingGrid from './components/ListingGrid';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';
import { listings } from './data/listings';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMobileNav, setActiveMobileNav] = useState('explore');
  const [wishlistIds, setWishlistIds] = useState([]);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(25000);
  const [minRating, setMinRating] = useState(0);
  const [viewMode, setViewMode] = useState('rows');

  const handleToggleWishlist = (listingId, isLiked) => {
    setWishlistIds((prev) => {
      if (isLiked) {
        return prev.includes(listingId) ? prev : [...prev, listingId];
      }
      return prev.filter((id) => id !== listingId);
    });
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(25000);
    setMinRating(0);
    setActiveMobileNav('explore');
    setViewMode('rows');
  };

  const activeFilterCount =
    (maxPrice < 25000 ? 1 : 0) + (minRating > 0 ? 1 : 0);

  const isDefaultBrowse =
    selectedCategory === 'All' &&
    !searchQuery.trim() &&
    activeFilterCount === 0 &&
    activeMobileNav !== 'wishlists' &&
    viewMode === 'rows';

  const filteredListings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return listings.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        item.category === selectedCategory ||
        (Array.isArray(item.tags) && item.tags.includes(selectedCategory));

      const matchesSearch =
        !query ||
        item.location.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      const matchesPrice = item.price <= maxPrice;
      const matchesRating = item.rating >= minRating;

      const matchesMobileWishlist =
        activeMobileNav !== 'wishlists' || wishlistIds.includes(item.id);

      return (
        matchesCategory &&
        matchesSearch &&
        matchesPrice &&
        matchesRating &&
        matchesMobileWishlist
      );
    });
  }, [
    selectedCategory,
    searchQuery,
    maxPrice,
    minRating,
    activeMobileNav,
    wishlistIds,
  ]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#222222]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenFilters={() => setIsFiltersOpen(true)}
      />

      <CategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onOpenFilters={() => setIsFiltersOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      <main className="flex-1 pb-10">
        {(selectedCategory !== 'All' || searchQuery.trim() || activeFilterCount > 0 || viewMode === 'grid') && (
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 pt-5 sm:px-6 lg:px-10">
            <p className="text-sm font-medium text-[#717171]">
              Showing{' '}
              <span className="font-semibold text-[#222222]">
                {filteredListings.length}
              </span>{' '}
              {filteredListings.length === 1 ? 'stay' : 'stays'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-semibold text-[#222222] underline hover:text-[#FF385C]"
            >
              {viewMode === 'grid' && selectedCategory === 'All' && !searchQuery.trim() && activeFilterCount === 0
                ? 'Back to location rows'
                : 'Clear all'}
            </button>
          </div>
        )}

        <ListingGrid
          listings={filteredListings}
          isGrouped={isDefaultBrowse}
          onResetFilters={handleResetFilters}
          onToggleWishlist={handleToggleWishlist}
          onToggleGridMode={() => setViewMode('grid')}
        />
      </main>

      <Footer />

      <MobileNav
        activeNav={activeMobileNav}
        onSelectNav={setActiveMobileNav}
        wishlistCount={wishlistIds.length}
      />

      {/* Filters Modal */}
      {isFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
          onClick={() => setIsFiltersOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h2 className="text-base font-semibold text-[#222222]">Filters</h2>
              <button
                type="button"
                onClick={() => setIsFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#222222] hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 py-5">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="max-price-range"
                    className="font-semibold text-[#222222]"
                  >
                    Max price per night
                  </label>
                  <span className="font-semibold text-[#FF385C]">
                    ₹{maxPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  id="max-price-range"
                  type="range"
                  min={3000}
                  max={25000}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="mt-3 w-full accent-[#FF385C]"
                />
                <div className="mt-1 flex justify-between text-xs text-[#717171]">
                  <span>₹3,000</span>
                  <span>₹25,000+</span>
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-sm font-semibold text-[#222222]">
                  Minimum rating
                </p>
                <div className="flex flex-wrap gap-2">
                  {[0, 4.5, 4.7, 4.9].map((ratingOption) => {
                    const active = minRating === ratingOption;
                    return (
                      <button
                        key={ratingOption}
                        type="button"
                        onClick={() => setMinRating(ratingOption)}
                        className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#222222] bg-[#222222] text-white'
                            : 'border-gray-300 bg-white text-[#222222] hover:border-[#222222]'
                        }`}
                      >
                        {ratingOption === 0 ? 'Any rating' : `${ratingOption}+ ★`}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-sm font-semibold text-[#222222] underline"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setIsFiltersOpen(false)}
                className="rounded-xl bg-[#222222] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Show {filteredListings.length} stays
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
