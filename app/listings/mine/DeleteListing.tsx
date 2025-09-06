'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeleteListing({ id }: { id: number }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDelete = async () => {
    setError(null);
    if (!confirm('Delete this listing? This cannot be undone.')) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/listings/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to delete');
      }
      router.refresh();
    } catch (e: any) {
      setError(e.message || 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button onClick={onDelete} disabled={deleting} className="rounded border px-2 py-1 hover:bg-red-50 text-red-700 text-xs disabled:opacity-50">
        {deleting ? 'Deleting…' : 'Delete'}
      </button>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}


