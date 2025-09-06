'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import SuccessModal from '@/app/components/SuccessModal';

export default function NewListingPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: '', description: '', price: '', quantity: '', unit: 'KG', category: 'MAIZE', location: '' });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdId, setCreatedId] = useState<number | null>(null);

  const totalKsh = useMemo(() => {
    const p = Number(form.price);
    const q = Number(form.quantity);
    if (!p || !q) return 0;
    return Math.max(0, p * q);
  }, [form.price, form.quantity]);

  function useTemplate(kind: 'maize' | 'beans') {
    if (kind === 'maize') {
      setForm({
        title: 'Maize (Dry, Grade 1)',
        description:
          'Clean, dry maize grains suitable for milling. Harvested this season and properly stored.',
        price: '70',
        quantity: '100',
        unit: 'KG',
        category: 'MAIZE',
        location: 'Nakuru',
      });
    } else {
      setForm({
        title: 'Beans (Rosecoco)',
        description:
          'High-quality Rosecoco beans, handpicked and sorted. Ready for bulk orders.',
        price: '120',
        quantity: '80',
        unit: 'KG',
        category: 'BEANS',
        location: 'Nairobi',
      });
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title.trim());
      fd.append('description', form.description.trim());
      fd.append('price', String(Number(form.price)));
      fd.append('quantity', String(Number(form.quantity)));
      fd.append('unit', form.unit);
      fd.append('category', form.category);
      if (form.location) fd.append('location', form.location);
      const fileInput = document.getElementById('image') as HTMLInputElement | null;
      if (fileInput && fileInput.files && fileInput.files[0]) {
        fd.append('image', fileInput.files[0]);
      }
      const res = await fetch('/api/listings', { method: 'POST', body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to create listing');
      }
      const listing = await res.json();
      setCreatedId(listing.id);
      setShowSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {showSuccess && createdId && (
        <SuccessModal
          title="Listing created"
          message="Your produce is now live."
          onClose={() => { setShowSuccess(false); router.push('/listings/mine'); }}
          primaryCta={{ label: 'View my listings', onClick: () => { setShowSuccess(false); router.push('/listings/mine'); } }}
          secondaryCta={{ label: 'View listing page', onClick: () => { setShowSuccess(false); router.push(`/listings/${createdId}?created=1`); } }}
        />
      )}
      {/* Hero / value prop */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Publish your produce in minutes</h1>
              <p className="mt-1 text-sm text-gray-600">Reach verified buyers across Kenya. Boost your first listing for 7 days.</p>
              <div className="mt-2 inline-flex items-center rounded-full bg-green-50 text-green-700 px-2.5 py-1 text-xs font-medium border border-green-200">First listing boost included</div>
            </div>
            <div className="flex gap-3 text-sm text-gray-600">
              <div className="inline-flex items-center gap-2 rounded-md border bg-white px-3 py-2"><span className="text-green-600">✓</span> Verified buyers</div>
              <div className="inline-flex items-center gap-2 rounded-md border bg-white px-3 py-2"><span className="text-green-600">✓</span> M‑Pesa friendly</div>
              <div className="inline-flex items-center gap-2 rounded-md border bg-white px-3 py-2"><span className="text-green-600">✓</span> No middlemen</div>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 text-red-700 p-3 text-sm">{error}</div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left: form */}
          <form onSubmit={submit} className="lg:col-span-2 space-y-6">
            {/* Quick templates */}
            <div className="rounded-lg border bg-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-medium text-gray-900">Speed up with a template</h2>
                  <p className="text-xs text-gray-700">Auto-fill common crops. You can edit any field.</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => useTemplate('maize')} className="rounded-md border px-3 py-2 text-sm bg-green-50 text-green-700 hover:bg-green-100">Maize</button>
                  <button type="button" onClick={() => useTemplate('beans')} className="rounded-md border px-3 py-2 text-sm bg-blue-50 text-blue-700 hover:bg-blue-100">Beans</button>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="rounded-lg border bg-white p-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-900">1. Product details</h3>
                  <span className="text-xs text-gray-500">Clear, specific titles sell faster</span>
                </div>
                <input
                  className="mt-2 w-full rounded border border-gray-300 px-3 py-2"
                  placeholder="e.g., Maize (Dry, Grade 1)"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  className="w-full rounded border border-gray-300 px-3 py-2"
                  rows={6}
                  placeholder="Describe quality, harvest date, storage, delivery options..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Pricing & meta */}
            <div className="rounded-lg border bg-white p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900">2. Pricing & stock</h3>
                <span className="text-xs text-gray-500">Set fair prices to attract more buyers</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (KSh)</label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    className="w-full rounded border border-gray-300 px-3 py-2"
                    placeholder="e.g., 70"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity (units)</label>
                  <input
                    type="number"
                    min="1"
                    className="w-full rounded border border-gray-300 px-3 py-2"
                    placeholder="e.g., 100"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                  <select
                    className="w-full rounded border border-gray-300 px-3 py-2"
                    value={form.unit}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  >
                    <option value="KG">Kilograms (kg)</option>
                    <option value="G">Grams (g)</option>
                    <option value="BAG">Bag</option>
                    <option value="PIECE">Piece</option>
                    <option value="TON">Ton</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    className="w-full rounded border border-gray-300 px-3 py-2"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="MAIZE">Maize</option>
                    <option value="BEANS">Beans</option>
                    <option value="VEGETABLES">Vegetables</option>
                    <option value="FRUITS">Fruits</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location (County)</label>
                  <select
                    className="w-full rounded border border-gray-300 px-3 py-2"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  >
                    <option value="">Select county</option>
                    <option value="Nairobi">Nairobi</option>
                    <option value="Nakuru">Nakuru</option>
                    <option value="Kiambu">Kiambu</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">Photo</label>
                  <div className="rounded-lg border-2 border-dashed border-gray-300 p-3 bg-white">
                    <input
                      id="image"
                      name="image"
                      type="file"
                      accept="image/*"
                      className="w-full text-sm text-gray-900"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = URL.createObjectURL(file);
                          setPreviewUrl(url);
                        } else {
                          setPreviewUrl(null);
                        }
                      }}
                    />
                    {previewUrl && (
                      <div className="mt-3 relative rounded-md overflow-hidden aspect-w-16 aspect-h-10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={previewUrl} alt="Preview" className="absolute inset-0 h-full w-full object-cover" />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-2 text-xs text-white">
                          Preview
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-md bg-green-50 px-3 py-2 text-sm">
                <span className="text-gray-700">Estimated potential earnings</span>
                <span className="font-semibold text-green-700">KSh {totalKsh.toLocaleString()}</span>
              </div>
            </div>

            {/* Sticky submit bar (mobile inline as well) */}
            <div className="flex items-center justify-between rounded-lg border bg-white p-4">
              <div className="text-xs text-gray-600">
                <div className="flex items-center gap-2"><span className="text-green-600">✓</span> First listing boost</div>
                <div className="flex items-center gap-2"><span className="text-green-600">✓</span> No middlemen fees</div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="rounded px-5 py-2.5 btn-primary disabled:opacity-50"
              >
                {loading ? 'Publishing…' : 'Publish listing'}
              </button>
            </div>
          </form>

          {/* Right: live preview */}
          <aside className="sticky top-4 space-y-3">
            <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
              <div className="aspect-w-16 aspect-h-10 bg-gradient-to-br from-green-100 to-green-200 relative">
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewUrl} alt="Preview" className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl text-green-600 opacity-60">
                      {form.title.toLowerCase().includes('maize') ? '🌽' : form.title ? '🫘' : '🧺'}
                    </div>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold">Preview</span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 line-clamp-1">{form.title || 'Your product title'}</h4>
                  <span className="text-green-700 font-semibold">{form.price ? `KSh ${Number(form.price).toLocaleString()}` : 'KSh —'}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{form.description || 'A short description will appear here.'}</p>
                <div className="mt-3 text-xs text-gray-500">Stock: {form.quantity || '—'} units</div>
              </div>
            </div>
            <div className="rounded-lg border bg-white p-3 text-xs text-gray-600">
              Tip: Clear photos and specific quality details increase buyer trust and orders.
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}


