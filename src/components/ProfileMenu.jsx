import { useEffect } from 'react';

const MENU_TOP_ITEMS = [
  { id: 'signup', label: 'Sign up', bold: true },
  { id: 'login', label: 'Log in', bold: false },
];

const MENU_BOTTOM_ITEMS = [
  { id: 'host-home', label: 'Airbnb your home' },
  { id: 'host-exp', label: 'Host an experience' },
  { id: 'help', label: 'Help Center' },
];

export default function ProfileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="menu"
      aria-label="Account menu"
      className="absolute right-0 top-full mt-2.5 w-60 rounded-2xl bg-white py-2 shadow-[0_6px_24px_rgba(0,0,0,0.14)] ring-1 ring-black/5 z-50"
    >
      <div className="py-1">
        {MENU_TOP_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            onClick={onClose}
            className={`w-full px-4 py-2.5 text-left text-sm text-[#222222] transition-colors hover:bg-gray-100 ${
              item.bold ? 'font-semibold' : 'font-normal'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="my-1.5 h-px bg-gray-200" />

      <div className="py-1">
        {MENU_BOTTOM_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            onClick={onClose}
            className="w-full px-4 py-2.5 text-left text-sm font-normal text-[#222222] transition-colors hover:bg-gray-100"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
