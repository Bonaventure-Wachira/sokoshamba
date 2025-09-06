'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useSession } from 'next-auth/react';

type Role = 'FARMER' | 'BUYER' | undefined;

type ChecklistState = {
  dismissed: boolean;
  steps: Record<string, boolean>;
};

function useChecklist(role: Role) {
  const storageKey = useMemo(() => `onboarding:${role ?? 'GUEST'}`, [role]);
  const [state, setState] = useState<ChecklistState>({ dismissed: false, steps: {} });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setState(JSON.parse(raw));
    } catch {}
  }, [storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {}
  }, [storageKey, state]);

  const mark = (key: string) => setState((s) => ({ ...s, steps: { ...s.steps, [key]: true } }));
  const dismiss = () => setState((s) => ({ ...s, dismissed: true }));

  const bump = (metric: string) => {
    try {
      const key = `${storageKey}:metrics`;
      const raw = localStorage.getItem(key);
      const obj = raw ? JSON.parse(raw) : {};
      obj[metric] = (obj[metric] || 0) + 1;
      localStorage.setItem(key, JSON.stringify(obj));
    } catch {}
  };

  return { state, mark, dismiss, bump };
}

export default function Onboarding() {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role as Role;
  const name = session?.user?.name ?? 'there';
  const { state, mark, dismiss, bump } = useChecklist(role);

  if (!session || state.dismissed) return null;

  const isFarmer = role === 'FARMER';

  const steps = isFarmer
    ? [
        { key: 'verify', label: 'Verify phone / M-Pesa', href: '/#mpesa' },
        { key: 'listing', label: 'Create first listing', href: '/listings' },
        { key: 'share', label: 'Share your listing', href: '/listings' },
      ]
    : [
        { key: 'location', label: 'Set your location', href: '/listings' },
        { key: 'prefs', label: 'Save preferences', href: '/listings' },
        { key: 'order', label: 'Place your first order', href: '/listings' },
      ];

  const cta = isFarmer
    ? { href: '/listings/new', label: 'Create your first listing' }
    : { href: '/listings', label: 'Browse listings near me' };

  const completedCount = steps.filter((s) => state.steps[s.key]).length;
  const allDone = completedCount === steps.length;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-xl border bg-white/90 backdrop-blur p-4 sm:p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
              {isFarmer ? `Welcome to Sokoshamba, ${name}.` : `Welcome, ${name}.`}
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              {isFarmer ? 'Let’s get your produce in front of buyers.' : 'Find fresh produce near you.'}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-green-50 text-green-700 px-2.5 py-1 text-xs font-medium border border-green-200">
                {isFarmer ? 'First listing boosted for 7 days' : 'KSh 100 off your first order'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/254700000000?text=Hi%20Sokoshamba%20Support%2C%20I%20need%20help."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-green-200 bg-white px-3 py-1.5 text-sm text-green-700 hover:bg-green-50"
              onClick={() => bump('whatsapp')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M12.04 2c-5.51 0-9.98 4.47-9.98 9.98 0 1.76.47 3.47 1.36 4.98L2 22l5.2-1.36c1.46.79 3.11 1.2 4.78 1.2 5.51 0 9.98-4.47 9.98-9.98C21.96 6.47 17.55 2 12.04 2Zm5.83 14.26c-.25.71-1.22 1.15-1.68 1.18-.43.03-.98.04-1.58-.1-.36-.08-.83-.27-1.43-.53-2.51-1.09-4.15-3.63-4.27-3.8-.12-.17-1.02-1.36-1.02-2.6 0-1.24.65-1.85.88-2.1.24-.24.52-.3.7-.3.17 0 .35 0 .5.01.16.01.38-.06.6.46.25.6.86 2.06.93 2.2.07.14.11.31.02.5-.08.17-.12.28-.24.43-.12.14-.26.32-.37.43-.12.12-.25.25-.11.49.14.24.63 1.04 1.35 1.68.93.83 1.71 1.1 1.95 1.22.24.12.39.1.53-.06.14-.17.6-.7.76-.94.17-.24.32-.2.54-.12.21.07 1.33.63 1.56.74.23.11.38.17.43.26.05.08.05.74-.2 1.44Z" />
              </svg>
              WhatsApp Help
            </a>
            <button
              onClick={() => {
                bump('dismiss');
                dismiss();
              }}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Dismiss onboarding"
            >
              ×
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <Link
            href={cta.href}
            className="inline-flex items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
            onClick={() => bump('cta')}
          >
            {cta.label}
          </Link>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 border border-gray-200">
              {completedCount}/{steps.length} steps
            </span>
            <span className="text-xs text-gray-500">{allDone ? 'Onboarding complete' : 'Complete the steps below'}</span>
          </div>
        </div>

        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.key} className="flex items-center justify-between rounded border p-3 text-sm">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${
                    state.steps[s.key] ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {state.steps[s.key] ? '✓' : '•'}
                </span>
                <span className={state.steps[s.key] ? 'text-gray-500 line-through' : 'text-gray-800'}>{s.label}</span>
              </div>
              <Link
                href={s.href}
                onClick={() => {
                  mark(s.key);
                  bump(`step:${s.key}`);
                }}
                className="text-green-600 hover:text-green-700"
              >
                {state.steps[s.key] ? 'View' : 'Do'}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


