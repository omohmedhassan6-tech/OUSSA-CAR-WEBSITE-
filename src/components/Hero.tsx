import { Globe, MessageCircle, Phone, Search } from 'lucide-react';
import { AGENCY_CONFIG, type Currency, type Language } from '../config/agency';
import { BrandLogo3D } from './BrandLogo3D';

interface HeroProps {
  lang: Language;
  currency: Currency;
  searchQuery: string;
  quickDate: string;
  onLanguageChange: (lang: Language) => void;
  onCurrencyChange: (currency: Currency) => void;
  onSearchChange: (val: string) => void;
  onQuickDateChange: (val: string) => void;
  onExploreFleet: () => void;
  onOpenWhatsAppSection: () => void;
}

export function Hero({
  lang,
  currency,
  searchQuery,
  quickDate,
  onLanguageChange,
  onCurrencyChange,
  onSearchChange,
  onQuickDateChange,
  onExploreFleet,
  onOpenWhatsAppSection,
}: HeroProps) {
  const isAr = lang === 'ar';

  return (
    <section id="accueil" className="relative border-b border-[#2A313E]/70">
      <div className="relative overflow-hidden">
        <img
          src={AGENCY_CONFIG.heroImagePath}
          alt={
            isAr
              ? 'مرسيدس G63 AMG أمام فيلا مغربية — OUSSA CAR'
              : 'Mercedes-AMG G63 devant une villa marocaine — OUSSA CAR'
          }
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#0C0F14]/92 via-[#0C0F14]/52 to-[#0C0F14]/15'
              : 'bg-gradient-to-r from-[#0C0F14]/92 via-[#0C0F14]/52 to-[#0C0F14]/15'
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C0F14] via-transparent to-[#0C0F14]/35"
        />

        <div className="relative mx-auto flex min-h-[460px] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 md:min-h-[540px] lg:min-h-[600px] lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-5">
              <BrandLogo3D variant="hero" />
            </div>

            <p className="mb-3 text-xs font-medium tracking-wide text-[#D4AF6A] sm:text-sm">
              {isAr
                ? 'كراء السيارات · كيلومتراج غير محدود · توصيل متوفر'
                : 'Location de voitures · Kilométrage illimité · Livraison disponible'}
            </p>

            <h1 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-[3.75rem]">
              {isAr
                ? 'اكري سيارتك الفاخرة أو الاقتصادية بكل ثقة'
                : 'Votre voiture au Maroc, réservée en un message'}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E6E2D9] sm:text-lg">
              {isAr
                ? 'أسطول متكامل من Range Rover و Porsche و Mercedes-Benz و Audi و Volkswagen و Dacia و Renault و Peugeot و Fiat بنفس الأثمنة الشفافة وحجز فوري عبر واتساب.'
                : 'Range Rover, Porsche, Mercedes-Benz, Audi, Volkswagen, Dacia, Renault, Peugeot et Fiat. Tarifs par jour transparents et confirmation immédiate sur WhatsApp.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenWhatsAppSection}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-[#1FA855] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#198E47] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageCircle className="h-4.5 w-4.5" strokeWidth={2} />
                <span>{isAr ? 'احجز عبر واتساب' : 'Réserver sur WhatsApp'}</span>
              </button>

              <a
                href="#flotte"
                className="inline-flex min-h-12 items-center px-2 text-sm font-semibold text-[#F5F2EB] underline decoration-[#D4AF6A]/60 underline-offset-8 transition-colors hover:text-[#D4AF6A] hover:decoration-[#D4AF6A] whitespace-nowrap shrink-0"
              >
                {isAr ? 'تصفح 35 سيارة متوفرة' : 'Découvrir les 35 véhicules'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 2x2 Quick Booking & Preference Strip matching screenshot layout */}
      <div className="border-t border-[#D4AF6A]/20 bg-[#141922]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#2A313E] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-4 sm:border-b sm:border-[#2A313E]/70 sm:pe-8">
            <Search className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
            <div className="w-full min-w-0">
              <label htmlFor="hero-search" className="block text-xs text-[#A1A7B3]">
                {isAr ? 'ابحث عن سيارة' : 'Rechercher un modèle'}
              </label>
              <input
                id="hero-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onExploreFleet();
                }}
                placeholder={isAr ? 'مثال: G63, Evoque, Golf 8...' : 'Ex: G63, Evoque, Clio 5...'}
                className="mt-0.5 w-full bg-transparent text-sm font-medium text-[#F5F2EB] placeholder:text-[#727A8A] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 py-4 sm:border-b sm:border-[#2A313E]/70 sm:border-s sm:border-s-[#2A313E]/70 sm:ps-8">
            <div className="w-full min-w-0">
              <label htmlFor="hero-date" className="block text-xs text-[#A1A7B3]">
                {isAr ? 'تاريخ الاستلام' : 'Date de départ'}
              </label>
              <input
                id="hero-date"
                type="date"
                dir="ltr"
                value={quickDate}
                onChange={(e) => onQuickDateChange(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-start text-sm font-medium text-[#F5F2EB] tabular-nums focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 py-4 sm:pe-8">
            <div>
              <span className="block text-xs text-[#A1A7B3]">
                {isAr ? 'العملة واللغة' : 'Devise & Langue'}
              </span>
              <div className="mt-1 flex items-center gap-2">
                <select
                  aria-label={isAr ? 'اختر العملة' : 'Choisir la devise'}
                  value={currency}
                  onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                  className="rounded-md border border-[#2A313E] bg-[#0C0F14] px-2.5 py-1 text-xs font-semibold text-[#F5F2EB] cursor-pointer"
                >
                  <option value="MAD">MAD (DH)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="USD">USD ($)</option>
                </select>

                <button
                  type="button"
                  onClick={() => onLanguageChange(isAr ? 'fr' : 'ar')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#2A313E] bg-[#0C0F14] px-2.5 py-1 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label={isAr ? 'Passer en français' : 'التبديل إلى العربية'}
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{isAr ? 'FR' : 'AR'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 py-4 sm:border-s sm:border-[#2A313E]/70 sm:ps-8">
            <a
              href={`tel:${AGENCY_CONFIG.whatsappNumber}`}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#D8D4CB] transition-colors hover:text-[#D4AF6A] whitespace-nowrap shrink-0"
              dir="ltr"
            >
              <Phone className="h-4 w-4 text-[#D4AF6A]" />
              <span className="tabular-nums">{AGENCY_CONFIG.displayPhone}</span>
            </a>

            <button
              type="button"
              onClick={onExploreFleet}
              className="rounded-lg border border-[#D4AF6A]/60 bg-[#D4AF6A]/10 px-4 py-2 text-xs font-semibold text-[#D4AF6A] transition-colors hover:bg-[#D4AF6A] hover:text-[#0C0F14] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAr ? 'عرض السيارات' : 'Voir l’offre'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
