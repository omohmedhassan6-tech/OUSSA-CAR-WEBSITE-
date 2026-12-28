import { MessageCircle } from 'lucide-react';
import type { Language } from '../config/agency';
import { MOTORCYCLES, type Motorcycle } from '../data/motorcycles';
import { CarImage } from './CarImage';

interface MotorcyclesSectionProps {
  lang: Language;
  onSelectMotorcycle: (moto: Motorcycle) => void;
}

export function MotorcyclesSection({ lang, onSelectMotorcycle }: MotorcyclesSectionProps) {
  const isAr = lang === 'ar';

  return (
    <section
      id="motos"
      className="scroll-mt-20 border-t border-[#D4AF6A]/20 bg-[#0E1219] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#2A313E] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#D4AF6A] sm:text-sm">
              {isAr ? 'الدراجات النارية · 5 موديلات متوفرة' : 'Motos & Maxi-Scooters · 5 modèles'}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-4xl">
              {isAr ? 'كراء الدراجات النارية' : 'Notre collection deux-roues'}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A7B3]">
            {isAr
              ? 'تأكيد التوفر والأثمنة مباشرة عبر واتساب حسب المدة ومدينة التسليم.'
              : 'Disponibilité et tarif personnalisé sur WhatsApp selon vos dates et votre ville.'}
          </p>
        </div>

        {/* Balanced editorial 2+3 grid (zero orphan empty slots on desktop!) */}
        <div
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6"
          data-testid="motorcycles-grid"
        >
          {MOTORCYCLES.map((moto) => {
            const isHeroPair = Boolean(moto.featured);
            return (
              <article
                key={moto.id}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#2A313E] bg-[#141922] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF6A]/45 ${
                  isHeroPair ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectMotorcycle(moto)}
                  aria-label={`${isAr ? 'طلب حجز' : 'Réserver'} ${moto.name}`}
                  className={`relative w-full overflow-hidden bg-[#1C2330] text-start cursor-pointer ${
                    isHeroPair ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <CarImage
                    src={moto.image}
                    alt={`${moto.name} — OUSSA CAR`}
                    brand={moto.brand}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#A1A7B3]">
                    <span>{moto.brand}</span>
                    <span className="tabular-nums text-[#D8D4CB]" dir="ltr">
                      {moto.engine}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#F5F2EB] sm:text-xl">
                    <button
                      type="button"
                      onClick={() => onSelectMotorcycle(moto)}
                      className="text-start transition-colors hover:text-[#D4AF6A] cursor-pointer"
                    >
                      {moto.name}
                    </button>
                  </h3>

                  <p className="mt-1 text-xs text-[#A1A7B3]">
                    {isAr ? moto.subtitleAr : moto.subtitleFr}
                    <span aria-hidden="true"> · </span>
                    {isAr ? moto.transmissionAr : moto.transmissionFr}
                  </p>

                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#2A313E]/80 pt-4 mt-5">
                    <div>
                      <span className="block text-xs text-[#A1A7B3]">
                        {isAr ? 'الثمن' : 'Tarif'}
                      </span>
                      <span className="text-sm font-semibold text-[#D4AF6A]">
                        {isAr ? 'على واتساب' : 'Sur devis WhatsApp'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectMotorcycle(moto)}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#1FA855] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#198E47] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{isAr ? 'احجز واتساب' : 'Réserver'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
