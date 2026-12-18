'use client';

import { AlertTriangle } from 'lucide-react';
import { useStorageWarning } from '@/store';

export function StorageWarningBanner() {
  const warning = useStorageWarning();

  if (!warning) return null;

  return (
    <div
      role="status"
      className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900"
    >
      <div className="container flex items-center gap-2.5">
        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
        <span>{warning}</span>
      </div>
    </div>
  );
}
