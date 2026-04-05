import { Link } from "wouter";

interface MenuItem {
  name: string;
  retail: number;
  wholesale: number;
  note?: string;
}

interface MenuCategory {
  title: string;
  emoji: string;
  description: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: "Breads & Pavs",
    emoji: "🍞",
    description: "Soft, freshly baked pavs and burger buns for everyday use and bulk catering.",
    items: [
      { name: "Pav", retail: 30, wholesale: 23 },
      { name: "Vada Pav", retail: 30, wholesale: 25 },
      { name: "Burger Bun (4 piece)", retail: 30, wholesale: 23 },
      { name: "Burger Bun (6 piece)", retail: 30, wholesale: 25 },
    ],
  },
  {
    title: "Sandwich Breads",
    emoji: "🥪",
    description: "Square loaves available in two sizes — perfect for sandwiches, toast, and catering.",
    items: [
      { name: "Sandwich Bread (4×4)", retail: 45, wholesale: 40 },
      { name: "Sandwich Bread (5×5)", retail: 80, wholesale: 70 },
    ],
  },
  {
    title: "Fresh Pizza Bases",
    emoji: "🍕",
    description: "Hand-stretched pizza bases from 7\" to 12\" — restaurant quality at wholesale prices.",
    items: [
      { name: "Pizza Base 7 inch", retail: 25, wholesale: 21 },
      { name: "Pizza Base 8 inch", retail: 25, wholesale: 22 },
      { name: "Pizza Base 9 inch", retail: 30, wholesale: 25 },
      { name: "Pizza Base 10 inch", retail: 30, wholesale: 25 },
      { name: "Pizza Base 12 inch", retail: 40, wholesale: 32 },
    ],
  },
];

function PriceTag({ label, price, type }: { label: string; price: number; type: "retail" | "wholesale" }) {
  return (
    <div
      className={`flex flex-col items-center p-2.5 rounded-xl ${
        type === "wholesale"
          ? "bg-amber-50 border border-amber-200"
          : "bg-stone-50 border border-stone-200"
      }`}
    >
      <span className={`text-xs font-medium mb-0.5 ${type === "wholesale" ? "text-amber-700" : "text-stone-500"}`}>
        {label}
      </span>
      <span className={`text-lg font-bold ${type === "wholesale" ? "text-amber-700" : "text-stone-800"}`}>
        ₹{price}
      </span>
    </div>
  );
}

export default function Menu() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-b border-amber-100 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-stone-900 mb-3">Our Menu</h1>
          <p className="text-stone-600 text-lg max-w-xl mx-auto">
            All items are baked fresh daily. Wholesale pricing available for bulk and regular orders.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-white border border-amber-200 rounded-full px-4 py-2 text-sm text-stone-700">
            <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            For orders, call <a href="tel:9509055930" className="text-amber-700 font-semibold hover:text-amber-600 ml-1">9509055930</a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {menuData.map((category) => (
          <section key={category.title} className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{category.emoji}</span>
                <div>
                  <h2 className="text-xl font-bold text-stone-900">{category.title}</h2>
                  <p className="text-stone-500 text-sm mt-0.5">{category.description}</p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-stone-900 text-sm font-semibold hover:bg-amber-400 active:bg-amber-600 transition-colors whitespace-nowrap shrink-0"
              >
                Request Bulk Order
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="px-3 sm:px-6">
              <div className="hidden sm:grid grid-cols-12 gap-2 px-3 py-3 text-xs font-semibold text-stone-400 uppercase tracking-wide border-b border-stone-50">
                <div className="col-span-6">Item</div>
                <div className="col-span-3 text-center">Retail Price</div>
                <div className="col-span-3 text-center">Wholesale Price</div>
              </div>
              <div className="divide-y divide-stone-50">
                {category.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3 px-3 flex flex-col sm:grid sm:grid-cols-12 sm:items-center gap-3 hover:bg-amber-50/40 transition-colors rounded-lg my-1"
                  >
                    <div className="sm:col-span-6">
                      <span className="font-medium text-stone-800">{item.name}</span>
                    </div>
                    <div className="flex gap-3 sm:contents">
                      <div className="sm:col-span-3 flex justify-start sm:justify-center">
                        <PriceTag label="Retail" price={item.retail} type="retail" />
                      </div>
                      <div className="sm:col-span-3 flex justify-start sm:justify-center">
                        <PriceTag label="Wholesale" price={item.wholesale} type="wholesale" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 bg-amber-50/30 border-t border-amber-100">
              <p className="text-xs text-stone-500 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-amber-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Wholesale pricing applies on minimum order quantities. Contact us for more details.
              </p>
            </div>
          </section>
        ))}

        <div className="bg-gradient-to-r from-amber-500 to-orange-400 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Need a Custom Bulk Order?</h2>
          <p className="text-stone-800 mb-6 max-w-lg mx-auto">
            Running a restaurant, hotel, or canteen? We can fulfill large recurring orders with competitive wholesale pricing. Reach out and let's discuss.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-stone-900 text-white font-semibold hover:bg-stone-800 transition-all shadow-lg hover:-translate-y-0.5"
          >
            Send Inquiry
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
