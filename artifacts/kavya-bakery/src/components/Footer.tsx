import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import logo from "@assets/image_1775378976719.png";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-stone-900 text-stone-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img
                src={logo}
                alt="Kavya Bakery Logo"
                className="h-9 w-9 rounded-lg object-cover"
              />
              <div>
                <div className="font-bold text-white text-sm">Kavya Bakery</div>
                <div className="text-xs text-amber-400">काव्या बेकरी</div>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              {t("footer_tagline")}
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">{t("footer_address_title")}</h3>
            <div className="space-y-2 text-sm text-stone-400">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Gopinath mandir ke piche, ward No. 38, bhojlai bass, Sujangarh, Churu (Raj.) - 331507</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:9509055930" className="hover:text-amber-400 transition-colors font-medium">Mobile: 9509055930</a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">{t("footer_reg_title")}</h3>
            <div className="space-y-2 text-xs text-stone-400">
              <div className="bg-stone-800 rounded-lg p-3 space-y-2">
                <div>
                  <span className="text-stone-500 uppercase text-xs tracking-wide block mb-0.5">UDYAM</span>
                  <span className="text-stone-300 font-mono">UDYAM-RJ-11-0002141</span>
                </div>
                <div className="border-t border-stone-700 pt-2">
                  <span className="text-stone-500 uppercase text-xs tracking-wide block mb-0.5">FSSAI State License</span>
                  <span className="text-stone-300 font-mono">12225028000768</span>
                </div>
                <div className="border-t border-stone-700 pt-2">
                  <span className="text-stone-500 uppercase text-xs tracking-wide block mb-0.5">GSTIN</span>
                  <span className="text-stone-300 font-mono">08KDPPS7831P1Z6</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>{t("footer_rights")}</p>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-amber-400 transition-colors">{t("nav_home")}</Link>
            <Link href="/menu" className="hover:text-amber-400 transition-colors">{t("nav_menu")}</Link>
            <Link href="/contact" className="hover:text-amber-400 transition-colors">{t("nav_contact")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
