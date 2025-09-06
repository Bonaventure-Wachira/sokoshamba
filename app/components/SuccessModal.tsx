'use client';

import { useEffect } from 'react';

export default function SuccessModal({ title, message, onClose, primaryCta, secondaryCta }: {
  title: string;
  message: string;
  onClose: () => void;
  primaryCta?: { label: string; onClick: () => void };
  secondaryCta?: { label: string; onClick: () => void };
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative mx-4 w-full max-w-md rounded-2xl bg-white shadow-lg">
        <div className="p-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">✓</div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="mt-2 text-sm text-gray-600">{message}</p>
          <div className="mt-5 flex items-center justify-center gap-3">
            {secondaryCta && (
              <button onClick={secondaryCta.onClick} className="rounded border px-4 py-2 text-sm hover:bg-gray-50">{secondaryCta.label}</button>
            )}
            {primaryCta && (
              <button onClick={primaryCta.onClick} className="rounded bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700">{primaryCta.label}</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


