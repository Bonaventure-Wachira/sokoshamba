'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

export default function OrderForm({ listingId, price, max }: { listingId: number; price: number; max: number }) {
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { data: session } = useSession();

  useEffect(() => {
    setQty(1);
  }, [listingId]);

  const total = price * qty;

  async function placeOrder() {
    setError('');
    setLoading(true);
    try {
      if (!session) {
        const redirectTo = encodeURIComponent(`/listings/${listingId}`);
        window.location.href = `/auth/login?callbackUrl=${redirectTo}`;
        return;
      }
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listingId, quantity: qty }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to create order');
      }
      const order = await res.json();
      window.location.href = `/orders/${order.id}`;
    } catch (e: any) {
      setError(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      {error && <div className="rounded border border-red-200 bg-red-50 text-red-700 p-2 text-sm">{error}</div>}
      <div className="flex items-center gap-3">
        <button className="w-10 h-10 border rounded-lg" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>-</button>
        <input type="number" min={1} max={max} value={qty} onChange={(e) => setQty(Math.min(max, Math.max(1, Number(e.target.value) || 1)))} className="w-20 h-10 border rounded-lg text-center" />
        <button className="w-10 h-10 border rounded-lg" onClick={() => setQty((q) => Math.min(max, q + 1))} disabled={qty >= max}>+</button>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-gray-700">Total</span>
        <span className="text-xl font-semibold text-green-700">KSh {total.toLocaleString()}</span>
      </div>
      <button onClick={placeOrder} disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50">
        {loading ? 'Processing…' : (session ? 'Order with M‑Pesa' : 'Sign in to order')}
      </button>
    </div>
  );
}


