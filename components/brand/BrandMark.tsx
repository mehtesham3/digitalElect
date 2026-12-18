import { BUSINESS } from '@/config/business';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  showHindi?: boolean;
  className?: string;
}

export function BrandMark({
  tone = 'dark',
  showHindi = true,
  className,
}: BrandMarkProps) {
  const isLight = tone === 'light';

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="38"
          height="38"
          rx="9"
          fill={isLight ? '#2563EB' : '#0B172E'}
        />
        <rect
          x="1"
          y="1"
          width="36"
          height="36"
          rx="8"
          stroke={isLight ? '#60A5FA' : '#2563EB'}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <text
          x="19"
          y="24"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="700"
          letterSpacing="0.06em"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {BUSINESS.shortMonogram}
        </text>
      </svg>

      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            'text-base font-bold tracking-tight sm:text-lg',
            isLight ? 'text-white' : 'text-navy-900'
          )}
        >
          {BUSINESS.name}
        </span>
        {showHindi && (
          <span
            className={cn(
              'font-devanagari text-xs font-medium',
              isLight ? 'text-slate-300' : 'text-muted-foreground'
            )}
          >
            {BUSINESS.hindiName}
          </span>
        )}
      </span>
    </span>
  );
}
