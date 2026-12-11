import { useState } from 'react';

export default function ImageSlider({ images, altTitle }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-[20/19] w-full rounded-xl bg-gray-200" />
    );
  }

  const total = images.length;

  const handlePrev = (event) => {
    event.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = (event) => {
    event.stopPropagation();
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (event, index) => {
    event.stopPropagation();
    setCurrentIndex(index);
  };

  return (
    <div className="relative aspect-[20/19] w-full overflow-hidden rounded-2xl bg-gray-100">
      <img
        src={images[currentIndex]}
        alt={`${altTitle} — photo ${currentIndex + 1} of ${total}`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Subtle bottom gradient for dot legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent" />

      {/* Left Arrow (shown on card hover / focus) */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous image"
        className="absolute left-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#222222] opacity-0 shadow-md transition-all duration-200 hover:scale-105 hover:bg-white focus:opacity-100 group-hover:opacity-100"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
        </svg>
      </button>

      {/* Right Arrow (shown on card hover / focus) */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next image"
        className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#222222] opacity-0 shadow-md transition-all duration-200 hover:scale-105 hover:bg-white focus:opacity-100 group-hover:opacity-100"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Pagination Dots */}
      <div
        role="tablist"
        aria-label="Listing photos"
        className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5"
      >
        {images.map((_, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View photo ${index + 1}`}
              onClick={(e) => handleDotClick(e, index)}
              className={`rounded-full transition-all duration-200 ${
                isActive
                  ? 'h-2 w-2 bg-white shadow-sm'
                  : 'h-1.5 w-1.5 bg-white/60 hover:bg-white/90'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
