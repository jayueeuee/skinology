import { useState } from 'react';
import {
  TREATMENTS,
  type TreatmentCategory,
  type TreatmentItem,
} from '../data/clinicData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { TiltCard } from '../components/TiltCard';

interface TreatmentsPageProps {
  onOpenTreatmentModal: (treatment: TreatmentItem) => void;
  onBookTreatment: (treatmentName: string) => void;
}

export function TreatmentsPage({
  onOpenTreatmentModal,
  onBookTreatment,
}: TreatmentsPageProps) {
  const [filter, setFilter] = useState<TreatmentCategory>('all');

  const visibleTreatments =
    filter === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === filter);

  const getColSpan = (index: number, total: number) => {
    if (total === 5) {
      return index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
    }
    if (total === 2 || total === 1) return 'lg:col-span-3';
    return 'lg:col-span-2';
  };

  return (
    <main
      id="treatments-showcase"
      className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-5 md:px-10 max-w-7xl mx-auto w-full relative z-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-lg uppercase text-primary">
            Curated Clinical Care
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
            Treatments &amp; Services
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Explore our five signature dermatology, cosmetology, aesthetics,
            laser, and hair restoration services. Specific protocols are
            confirmed by our doctor during your consultation.
          </p>
        </div>

        <div
          className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1 sm:pb-0 -mx-1 px-1"
          role="tablist"
          aria-label="Service Categories"
        >
          {(
            [
              { key: 'all', label: 'All (5)' },
              { key: 'dermatology', label: 'Dermatology' },
              { key: 'cosmetology', label: 'Cosmetology' },
              { key: 'aesthetics-laser', label: 'Aesthetics & Laser' },
              { key: 'hair', label: 'Hair Care' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-full font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.key
                  ? 'bg-deep-charcoal text-warm-ivory'
                  : 'bg-champagne-beige text-deep-charcoal hover:bg-soft-nude'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch perspective-1000">
        {visibleTreatments.map((item, idx) => (
          <TiltCard
            key={item.id}
            intensity={6}
            className={`${getColSpan(idx, visibleTreatments.length)} group bg-surface-container-lowest rounded-lg border border-outline-variant/50 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-transform duration-card-hover`}
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-champagne-beige">
                <ImageWithFallback
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.name}
                  className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-primary">
                  {item.subtitle}
                </span>
                <h2 className="font-headline text-title-lg text-deep-charcoal">
                  {item.name}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </div>
            <footer className="px-6 pb-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onOpenTreatmentModal(item)}
                className="font-label text-label-sm uppercase text-primary underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
              >
                Discover More
              </button>
              <button
                type="button"
                onClick={() => onBookTreatment(item.name)}
                className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                Book
              </button>
            </footer>
          </TiltCard>
        ))}
      </div>
    </main>
  );
}
