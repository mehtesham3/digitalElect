'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

interface RequestDrawerContextValue {
  open: boolean;
  preselectedService: string | null;
  openDrawer: (serviceName?: string) => void;
  closeDrawer: () => void;
}

const RequestDrawerContext = createContext<RequestDrawerContextValue | null>(null);

export function RequestDrawerProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  const openDrawer = useCallback((serviceName?: string) => {
    setPreselectedService(serviceName ?? null);
    setOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <RequestDrawerContext.Provider
      value={{ open, preselectedService, openDrawer, closeDrawer }}
    >
      {children}
    </RequestDrawerContext.Provider>
  );
}

export function useRequestDrawer(): RequestDrawerContextValue {
  const ctx = useContext(RequestDrawerContext);
  if (!ctx) {
    throw new Error('useRequestDrawer must be used inside RequestDrawerProvider');
  }
  return ctx;
}
