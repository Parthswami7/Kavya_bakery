import { useState } from "react";
import { Link, useLocation } from "wouter";

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-amber-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center shadow-sm group-hover:bg-amber-600 transition-colors">
              <span className="text-white font-bold text-sm">KB</span>
            </div>
            <div className="leading-tight">
              <div className="font-bold text-amber-900 text-base tracking-tight">Kavya Bakery</div>
              <div className="text-xs text-amber-600 hidden sm:block">काव्या बेकरी</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-amber-600 ${
                  location === link.href
                    ? "text-amber-600 border-b-2 border-amber-500 pb-0.5"
                    : "text-stone-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-amber-500 text-stone-900 text-sm font-semibold hover:bg-amber-400 active:bg-amber-600 transition-colors shadow-sm"
            >
              Order Inquiry
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-amber-50 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-amber-100 py-3 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location === link.href
                    ? "bg-amber-50 text-amber-700"
                    : "text-stone-700 hover:bg-amber-50 hover:text-amber-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-amber-100">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-4 py-2 rounded-lg bg-amber-500 text-stone-900 text-sm font-semibold hover:bg-amber-400 transition-colors"
              >
                Order Inquiry
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
