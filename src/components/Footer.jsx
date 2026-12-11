import { footerSections } from '../data/footerLinks';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-[#F7F7F7] pb-24 md:pb-8">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        {/* 3 Footer Columns */}
        <div className="grid grid-cols-1 gap-8 border-b border-gray-200 pb-10 md:grid-cols-3">
          {footerSections.map((section) => (
            <div key={section.id}>
              <h3 className="mb-3 text-sm font-semibold text-[#222222]">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => e.preventDefault()}
                      className="text-sm font-normal text-[#222222] transition-colors hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-[#222222] md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span>© 2026 Airbnb, Inc.</span>
            <span aria-hidden="true">·</span>
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="hover:underline"
            >
              Privacy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              className="hover:underline"
            >
              Terms
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#sitemap"
              onClick={(e) => e.preventDefault()}
              className="hover:underline"
            >
              Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#company-details"
              onClick={(e) => e.preventDefault()}
              className="hover:underline"
            >
              Company details
            </a>
          </div>

          <div className="flex items-center gap-5 font-semibold">
            <button
              type="button"
              className="flex items-center gap-1.5 hover:underline"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M3.6 9h16.8M3.6 15h16.8" />
                <path d="M12 3a13.5 13.5 0 0 1 0 18 13.5 13.5 0 0 1 0-18Z" />
              </svg>
              <span>English (IN)</span>
            </button>

            <button type="button" className="hover:underline">
              ₹ INR
            </button>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#717171]">
          Practice UI project created for educational purposes only. Not affiliated with or endorsed by Airbnb, Inc.
        </p>
      </div>
    </footer>
  );
}
