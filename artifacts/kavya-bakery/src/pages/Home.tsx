import { Link } from "wouter";

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1M4.22 4.22l.71.71m13.14 13.14l.71.71M1 12h2m18 0h2M4.22 19.78l.71-.71M18.36 5.64l.71-.71" />
      </svg>
    ),
    title: "Freshly Baked Daily",
    description: "Every product is baked fresh each morning using traditional recipes and premium ingredients.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "FSSAI Certified",
    description: "State Licensed under FSSAI (12225028000768), ensuring the highest food safety standards.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Wholesale Friendly",
    description: "Special wholesale pricing available for restaurants, hotels, and bulk buyers. Contact us today.",
  },
];

const categories = [
  {
    title: "Premium Pizza Bases",
    description: "Perfectly thin or thick crusts, available in 7\" to 12\" sizes for every pizza need.",
    badge: "7\" – 12\"",
    emoji: "🍕",
    gradient: "from-orange-50 to-red-50",
    border: "border-orange-200",
    badgeColor: "bg-orange-100 text-orange-700",
  },
  {
    title: "Fresh Burger Buns",
    description: "Soft, airy buns in 4-piece and 6-piece packs — ideal for quick service restaurants and street food vendors.",
    badge: "4 & 6 Piece Packs",
    emoji: "🍔",
    gradient: "from-amber-50 to-yellow-50",
    border: "border-amber-200",
    badgeColor: "bg-amber-100 text-amber-700",
  },
  {
    title: "Sandwich Breads",
    description: "Square loaves in 4×4 and 5×5 sizes for sandwiches, toast, and cafe applications.",
    badge: "4×4 & 5×5",
    emoji: "🍞",
    gradient: "from-yellow-50 to-amber-50",
    border: "border-yellow-200",
    badgeColor: "bg-yellow-100 text-yellow-700",
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-stone-50 py-20 px-4 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 50%, #f59e0b 0%, transparent 50%), radial-gradient(circle at 75% 20%, #d97706 0%, transparent 50%)",
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Serving Sujangarh since years
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-stone-900 leading-tight mb-6">
            Freshly Baked Every Day
            <span className="block text-amber-600">Wholesale & Retail</span>
          </h1>
          <p className="text-lg sm:text-xl text-stone-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Proudly serving Sujangarh with premium quality breads, buns, and pizza bases. From your neighbourhood kitchen to your plate — fresh, every morning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-amber-500 text-stone-900 font-semibold text-base hover:bg-amber-400 active:bg-amber-600 transition-all shadow-lg hover:shadow-amber-200 hover:-translate-y-0.5"
            >
              View Full Menu
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-stone-800 font-semibold text-base border border-stone-200 hover:bg-stone-50 hover:border-amber-300 transition-all shadow-sm hover:-translate-y-0.5"
            >
              Order Inquiry
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-amber-50/50 hover:bg-amber-50 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 mb-4">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-stone-900 mb-2">{f.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-3">Our Featured Categories</h2>
            <p className="text-stone-500 max-w-lg mx-auto">
              From fluffy buns to crispy pizza bases — find the perfect baked goods for your needs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <div
                key={i}
                className={`bg-gradient-to-br ${cat.gradient} border ${cat.border} rounded-2xl p-6 hover:shadow-md transition-all hover:-translate-y-1 group`}
              >
                <div className="text-4xl mb-4">{cat.emoji}</div>
                <div className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-3 ${cat.badgeColor}`}>
                  {cat.badge}
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">{cat.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed mb-4">{cat.description}</p>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 hover:text-amber-600 group-hover:gap-2.5 transition-all"
                >
                  See pricing
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-amber-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-stone-900 mb-3">Looking for Bulk Orders?</h2>
          <p className="text-stone-800 mb-8 text-lg">
            We offer special wholesale pricing for restaurants, hotels, canteens, and bulk buyers. Get in touch and we'll work out the best deal for you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-stone-900 text-white font-semibold text-base hover:bg-stone-800 transition-all shadow-lg hover:-translate-y-0.5"
          >
            Request Bulk Quote
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-stone-900 mb-8 text-center">Find Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-stone-900 text-sm mb-1">Our Address</div>
                  <div className="text-stone-600 text-sm">Gopinath mandir ke piche, ward No. 38, bhojlai bass, Sujangarh, Churu (Raj.) - 331507</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-stone-50">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-stone-900 text-sm mb-1">Call Us</div>
                  <a href="tel:9509055930" className="text-amber-600 font-medium hover:text-amber-700 transition-colors">9509055930</a>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
                <div className="font-semibold text-stone-900 text-sm mb-3">Certifications</div>
                <div className="space-y-2 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span className="text-stone-500">UDYAM:</span>
                    <span className="font-mono font-medium">UDYAM-RJ-11-0002141</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">FSSAI:</span>
                    <span className="font-mono font-medium">12225028000768</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">GSTIN:</span>
                    <span className="font-mono font-medium">08KDPPS7831P1Z6</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-sm aspect-video bg-stone-100 flex items-center justify-center">
              <div className="text-center text-stone-400 p-8">
                <svg className="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-sm font-medium">Sujangarh, Churu</p>
                <p className="text-xs">Rajasthan - 331507</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
