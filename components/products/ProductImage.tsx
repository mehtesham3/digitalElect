'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Package } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  iconClassName?: string;
}

export function ProductImage({
  src,
  alt,
  className,
  iconClassName,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  const hasValidSrc = Boolean(src && src.trim().length > 0 && !failed);

  return (
    <div
      className={cn(
        'relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-surface-subtle',
        className
      )}
    >
      {hasValidSrc ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-3"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-1.5 text-slate-400">
          <Package className={cn('h-9 w-9', iconClassName)} />
        </div>
      )}
    </div>
  );
}
