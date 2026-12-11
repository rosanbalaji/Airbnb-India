const GUEST_TYPES = [
  {
    key: 'adults',
    label: 'Adults',
    subtitle: 'Ages 13 or above',
  },
  {
    key: 'children',
    label: 'Children',
    subtitle: 'Ages 2 – 12',
  },
  {
    key: 'infants',
    label: 'Infants',
    subtitle: 'Under 2',
  },
  {
    key: 'pets',
    label: 'Pets',
    subtitle: 'Bringing a service animal?',
  },
];

export default function GuestPicker({ guests, onChange }) {
  const handleStep = (key, delta) => {
    onChange((prev) => {
      const nextValue = Math.max(0, prev[key] + delta);
      return { ...prev, [key]: nextValue };
    });
  };

  return (
    <div
      role="dialog"
      aria-label="Select guests"
      className="absolute right-0 top-full mt-3 w-80 sm:w-96 rounded-3xl bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.15)] ring-1 ring-black/5 z-50"
    >
      <div className="divide-y divide-gray-200">
        {GUEST_TYPES.map((type, index) => {
          const count = guests[type.key];
          const isZero = count === 0;

          return (
            <div
              key={type.key}
              className={`flex items-center justify-between ${
                index === 0 ? 'pb-4' : index === GUEST_TYPES.length - 1 ? 'pt-4' : 'py-4'
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-[#222222]">{type.label}</p>
                <p className="text-xs text-[#717171] mt-0.5">{type.subtitle}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={isZero}
                  onClick={() => handleStep(type.key, -1)}
                  aria-label={`Decrease ${type.label.toLowerCase()}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B0B0B0] text-base font-medium text-[#717171] transition-all hover:border-[#222222] hover:text-[#222222] active:scale-95 disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-300"
                >
                  −
                </button>

                <span
                  data-testid={`guest-count-${type.key}`}
                  className="w-5 text-center text-sm font-medium text-[#222222] tabular-nums"
                >
                  {count}
                </span>

                <button
                  type="button"
                  onClick={() => handleStep(type.key, 1)}
                  aria-label={`Increase ${type.label.toLowerCase()}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B0B0B0] text-base font-medium text-[#717171] transition-all hover:border-[#222222] hover:text-[#222222] active:scale-95"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
