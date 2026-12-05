import { IMAGES } from '../data/clinicData';

interface BrandIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  alt?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandIconProps['size']>, string> = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
};

export function BrandIcon({
  size = 'md',
  alt = 'SKINOLOGY icon',
  className = '',
}: BrandIconProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-pure-white overflow-hidden border border-outline-variant/70 shadow-xs shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={IMAGES.logo}
        alt={alt}
        className="w-full h-full object-contain scale-[1.45] select-none pointer-events-none"
      />
    </span>
  );
}
