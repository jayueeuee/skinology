import { Maximize2 } from 'lucide-react';
import { EQUIPMENT_ITEMS, type EquipmentItem } from '../data/clinicData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { TiltCard } from '../components/TiltCard';

interface EquipmentPageProps {
  onOpenEquipmentModal: (item: EquipmentItem) => void;
}

export function EquipmentPage({ onOpenEquipmentModal }: EquipmentPageProps) {
  const featured = EQUIPMENT_ITEMS[0];
  const supporting = EQUIPMENT_ITEMS.slice(1);

  return (
    <main
      id="machines-showcase"
      className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-5 md:px-10 max-w-7xl mx-auto w-full relative z-20"
    >
      <div className="flex flex-col gap-3 max-w-2xl mb-8 md:mb-12">
        <span className="font-label text-label-lg uppercase text-primary">
          Clinic Infrastructure
        </span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
          Advanced Skinology Equipment
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty">
          Authentic photography of our clinic treatment suites and aesthetic
          equipment. Equipment titles and descriptions below are editable so
          your clinic can insert confirmed details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch perspective-1000">
        {/* Featured Large Equipment Image */}
        <TiltCard
          intensity={4}
          className="lg:col-span-7 group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/50 shadow-md flex flex-col justify-between"
        >
          <button
            type="button"
            onClick={() => onOpenEquipmentModal(featured)}
            className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
          >
            <div className="aspect-[16/11] overflow-hidden bg-champagne-beige">
              <ImageWithFallback
                src={featured.src}
                alt={featured.alt}
                className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
              />
            </div>
          </button>
          <div className="p-6 md:p-8 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm uppercase text-primary">
                {featured.badge}
              </span>
              <button
                type="button"
                onClick={() => onOpenEquipmentModal(featured)}
                className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-primary hover:opacity-75 cursor-pointer"
              >
                <span>Inspect</span>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <h2 className="font-headline text-title-lg text-deep-charcoal">
              {featured.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {featured.description}
            </p>
          </div>
        </TiltCard>

        {/* Supporting Equipment Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {supporting.map((eq) => (
            <TiltCard
              key={eq.id}
              intensity={4}
              className="group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/50 shadow-md flex-1 flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenEquipmentModal(eq)}
                className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden bg-champagne-beige">
                  <ImageWithFallback
                    src={eq.src}
                    alt={eq.alt}
                    className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                  />
                </div>
              </button>
              <div className="p-5 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-title-lg text-deep-charcoal">
                    {eq.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onOpenEquipmentModal(eq)}
                    aria-label={`Inspect ${eq.title}`}
                    className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-primary hover:opacity-75 cursor-pointer shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  {eq.description}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </main>
  );
}
