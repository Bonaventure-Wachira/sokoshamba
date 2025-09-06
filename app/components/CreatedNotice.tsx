'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreatedNotice() {
  const params = useSearchParams();
  const router = useRouter();
  const created = params.get('created') === '1';
  const [showToast, setShowToast] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (created) {
      setShowToast(true);
      setShowBanner(true);
      const t = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(t);
    }
  }, [created]);

  const clearQuery = () => {
    const sp = new URLSearchParams(Array.from(params.entries()));
    sp.delete('created');
    router.replace('?' + sp.toString(), { scroll: false });
  };

  if (!created) return null;

  return (
    <>
      {showToast && (
        <div className="fixed top-4 right-4 z-50 rounded-md bg-green-600 text-white text-sm px-4 py-2 shadow">
          Listing published successfully
        </div>
      )}

      {showBanner && (
        <div className="mb-4 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-white">✓</span>
            <span>Your listing is live.</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/listings/new" className="rounded bg-green-600 px-3 py-1.5 text-white hover:bg-green-700">Create another</Link>
            <button onClick={() => { setShowBanner(false); clearQuery(); }} className="rounded border px-3 py-1.5 hover:bg-white/60">Dismiss</button>
          </div>
        </div>
      )}
    </>
  );
}


