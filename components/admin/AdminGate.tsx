'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Info, Lock, LogOut, Package, Settings, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BUSINESS } from '@/config/business';
import { cn } from '@/lib/utils';

const SESSION_UNLOCK_KEY = 'de:admin-unlocked';

const ADMIN_NAV = [
  { href: '/admin', label: 'Overview', icon: Settings },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/services', label: 'Services', icon: Wrench },
] as const;

function isNavActive(pathname: string, href: string): boolean {
  const normalized =
    pathname.endsWith('/') && pathname.length > 1
      ? pathname.slice(0, -1)
      : pathname;
  return normalized === href;
}

export function AdminGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [checkedSession, setCheckedSession] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const configuredPin = BUSINESS.adminPin.trim();

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1') {
        setUnlocked(true);
      }
    } catch {
      // sessionStorage unavailable
    } finally {
      setCheckedSession(true);
    }
  }, []);

  function unlockSession() {
    setUnlocked(true);
    setError(null);
    setPinInput('');
    try {
      window.sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }

  function lockSession() {
    setUnlocked(false);
    try {
      window.sessionStorage.removeItem(SESSION_UNLOCK_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function handlePinSubmit(e: FormEvent) {
    e.preventDefault();
    if (!configuredPin) {
      unlockSession();
      return;
    }
    if (pinInput.trim() === configuredPin) {
      unlockSession();
    } else {
      setError('Incorrect PIN. Please try again.');
    }
  }

  if (!checkedSession) {
    return (
      <section className="container py-16">
        <div className="mx-auto h-56 max-w-md animate-pulse rounded-2xl bg-white" />
      </section>
    );
  }

  if (!unlocked) {
    return (
      <section className="container py-12 sm:py-20">
        <Card className="mx-auto max-w-md bg-white">
          <CardHeader className="space-y-3 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-white">
              <Lock className="h-5 w-5" />
            </div>
            <CardTitle className="text-xl text-navy-900">
              {BUSINESS.name} Admin
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {configuredPin
                ? 'Enter the store PIN to manage products and services.'
                : 'No NEXT_PUBLIC_ADMIN_PIN is configured in this build.'}
            </p>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
              This lock is a convenience, not security. Data lives only in this
              browser. Use Export to back up.
            </div>

            <form onSubmit={handlePinSubmit} className="space-y-3">
              {configuredPin && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="admin-pin"
                    className="block text-sm font-medium text-navy-900"
                  >
                    Admin PIN
                  </label>
                  <input
                    id="admin-pin"
                    type="password"
                    inputMode="numeric"
                    autoFocus
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value);
                      setError(null);
                    }}
                    placeholder="Enter PIN"
                    className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {error && (
                    <p className="text-xs font-medium text-destructive" role="alert">
                      {error}
                    </p>
                  )}
                </div>
              )}

              <Button type="submit" size="lg" className="w-full">
                {configuredPin ? 'Unlock Admin' : 'Continue to Admin'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <div className="container space-y-6 py-6 sm:py-10">
      {/* Plain-language convenience notice */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950 sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <span>
          This lock is a convenience, not security. Data lives only in this
          browser. Use Export to back up.
        </span>
      </div>

      {/* Admin Nav Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
        <nav className="flex flex-wrap gap-1.5" aria-label="Admin sections">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-700 hover:bg-surface-subtle'
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="outline">
            <Link href="/products">View Store</Link>
          </Button>
          <Button size="sm" variant="ghost" onClick={lockSession}>
            <LogOut className="h-4 w-4" />
            <span>Lock</span>
          </Button>
        </div>
      </div>

      {children}
    </div>
  );
}
