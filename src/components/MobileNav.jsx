export default function MobileNav({
  activeNav,
  onSelectNav,
  wishlistCount = 0,
}) {
  const navItems = [
    {
      id: 'explore',
      label: 'Explore',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="m20 20-3.5-3.5" />
        </svg>
      ),
    },
    {
      id: 'wishlists',
      label: 'Wishlists',
      badge: wishlistCount > 0 ? wishlistCount : null,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 20.5s-7-4.5-9-9.2A5.2 5.2 0 0 1 12 6.8a5.2 5.2 0 0 1 9 4.5c-2 4.7-9 9.2-9 9.2Z"
          />
        </svg>
      ),
    },
    {
      id: 'login',
      label: 'Log in',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="8" r="4" />
          <path
            strokeLinecap="round"
            d="M5 20a7 7 0 0 1 14 0"
          />
        </svg>
      ),
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white md:hidden"
    >
      <div className="flex h-16 items-center justify-around px-4">
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectNav(item.id)}
              className={`relative flex flex-col items-center gap-1 px-3 py-1 transition-colors ${
                isActive ? 'text-[#FF385C]' : 'text-[#717171] hover:text-[#222222]'
              }`}
            >
              <span className="relative">
                {item.icon}
                {item.badge && (
                  <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF385C] px-1 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </span>
              <span className="text-[11px] font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
