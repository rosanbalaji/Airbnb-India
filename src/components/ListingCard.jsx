import { useState } from 'react';
import ImageSlider from './ImageSlider';

export default function ListingCard({ listing, onToggleWishlist }) {
  const [isLiked, setIsLiked] = useState(false);

  const handleHeartClick = (event) => {
    event.stopPropagation();
    const nextState = !isLiked;
    setIsLiked(nextState);
    if (onToggleWishlist) {
      onToggleWishlist(listing.id, nextState);
    }
  };

  const formattedPrice = listing.price.toLocaleString('en-IN');

  return (
    <article className="group cursor-pointer select-none">
      {/* Image Slider + Heart Overlay */}
      <div className="relative">
        <ImageSlider
          images={listing.images}
          altTitle={`${listing.description} in ${listing.location}`}
        />

        <button
          type="button"
          onClick={handleHeartClick}
          aria-pressed={isLiked}
          aria-label={
            isLiked
              ? `Remove ${listing.location} from wish list`
              : `Add ${listing.location} to wish list`
          }
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <span
            aria-hidden="true"
            className={`text-[22px] leading-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] transition-colors duration-200 ${
              isLiked ? 'text-[#FF385C]' : 'text-white'
            }`}
          >
            {isLiked ? '♥' : '♡'}
          </span>
        </button>

        {listing.badge && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#222222] shadow-sm">
            {listing.badge}
          </span>
        )}
      </div>

      {/* Listing Details */}
      <div className="mt-3 space-y-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-[15px] font-semibold text-[#222222]">
            {listing.location}
          </h3>
          <div className="flex shrink-0 items-center gap-1 text-sm font-medium text-[#222222]">
            <span aria-hidden="true" className="text-xs text-[#222222]">
              ★
            </span>
            <span>{listing.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="truncate text-sm text-[#717171]">{listing.description}</p>
        <p className="text-sm text-[#717171]">{listing.dates}</p>

        <p className="pt-1 text-sm text-[#222222]">
          <span className="font-semibold">₹{formattedPrice}</span>{' '}
          <span className="font-normal">night</span>
        </p>
      </div>
    </article>
  );
}
