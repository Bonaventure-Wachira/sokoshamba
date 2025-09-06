// app/listings/page.tsx
import React from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import SaveSearch from "@/app/components/SaveSearch";

async function getListings(query?: string) {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3007';
    const res = await fetch(`${baseUrl}/api/listings${query ? `?${query}` : ''}`, { cache: 'no-store' });

    if (!res.ok) {
      throw new Error(`Failed to fetch listings: ${res.statusText}`);
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching listings:", error);
    return [];
  }
}

export default async function ListingsPage({ searchParams }: { searchParams?: Promise<Record<string, string | string[]>> }) {
  const resolvedParams = (await searchParams) || {};
  const sp = new URLSearchParams();
  for (const [key, val] of Object.entries(resolvedParams)) {
    if (typeof val === 'string' && val) sp.append(key, val);
    else if (Array.isArray(val) && val[0]) sp.append(key, val[0]);
  }
  const q = sp.toString();
  const [listings, session] = await Promise.all([getListings(q), getServerSession(authOptions)]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">🌽 Fresh Produce</h1>
              <p className="mt-2 text-lg text-gray-600">
                Direct from Kenyan farms to your table
              </p>
            </div>
            <div className="mt-4 sm:mt-0 w-full sm:w-auto">
              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="text-sm text-gray-500">
                  {listings.length} products available
                </span>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  ✓ Verified Farmers
                </div>
              </div>
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
                <form className="flex flex-wrap items-center gap-2" action="/listings" method="get">
                  {/* Category chips */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button name="category" value="" className="rounded-full border px-3 py-1 text-xs hover:bg-gray-50" type="submit">All</button>
                    <button name="category" value="MAIZE" className="rounded-full border px-3 py-1 text-xs hover:bg-gray-50" type="submit">Maize</button>
                    <button name="category" value="BEANS" className="rounded-full border px-3 py-1 text-xs hover:bg-gray-50" type="submit">Beans</button>
                    <button name="category" value="VEGETABLES" className="rounded-full border px-3 py-1 text-xs hover:bg-gray-50" type="submit">Vegetables</button>
                    <button name="category" value="FRUITS" className="rounded-full border px-3 py-1 text-xs hover:bg-gray-50" type="submit">Fruits</button>
                  </div>
                  <select name="location" className="rounded border px-2 py-1 text-sm">
                    <option value="">All counties</option>
                    <option value="Nairobi">Nairobi</option>
                    <option value="Nakuru">Nakuru</option>
                    <option value="Kiambu">Kiambu</option>
                  </select>
                  <select name="sort" defaultValue="new" className="rounded border px-2 py-1 text-sm">
                    <option value="new">Newest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                  </select>
                  <input name="minPrice" type="number" placeholder="Min KSh" className="w-28 rounded border px-2 py-1 text-sm" />
                  <input name="maxPrice" type="number" placeholder="Max KSh" className="w-28 rounded border px-2 py-1 text-sm" />
                  <button className="rounded bg-green-600 px-3 py-1.5 text-white text-sm hover:bg-green-700" type="submit">Apply</button>
                </form>
                <SaveSearch />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {listings.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No listings available</h3>
            {session && (session.user as any)?.role === 'FARMER' ? (
              <div className="mt-4">
                <Link href="/listings/new" className="inline-flex items-center rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700">
                  Create your first listing
                </Link>
              </div>
            ) : (
              <p className="text-gray-500">Check back later for fresh produce from local farmers.</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing: any) => (
              <Link
                key={listing.id}
                href={`/listings/${listing.id}`}
                className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 overflow-hidden"
              >
                {/* Product Image Placeholder */}
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-green-100 to-green-200 relative overflow-hidden">
                  {listing.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={listing.imageUrl} alt={listing.title} className="absolute inset-0 h-full w-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl text-green-600 opacity-60">
                        {listing.title.includes('Maize') ? '🌽' : '🫘'}
                      </div>
                    </div>
                  )}
                  {/* Stock Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      {listing.quantity > 50 ? 'In Stock' : 'Limited'}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                      {listing.title}
                    </h3>
                    <div className="flex items-center text-yellow-500">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                      <span className="ml-1 text-sm font-medium">4.8</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {listing.description}
                  </p>

                  {/* Farmer Info */}
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-green-600 font-semibold text-sm">
                        {listing.farmer.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{listing.farmer.name}</p>
                      <p className="text-xs text-gray-500">{listing.farm?.location}</p>
                    </div>
                  </div>

                  {/* Price and Quantity */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-green-600">
                        KSh {listing.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">per {listing.unit ? String(listing.unit).toLowerCase() : 'unit'}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Available</p>
                      <p className="font-semibold text-gray-900">{listing.quantity} {listing.unit ? String(listing.unit).toLowerCase() : 'units'}</p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center group-hover:shadow-md">
                    <span>{(session && (session.user as any)?.role === 'BUYER') ? 'Order now' : 'View Details'}</span>
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Trust Indicators */}
        <div className="mt-16 bg-white rounded-xl shadow-sm p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Why Choose Sokoshamba?</h2>
            <p className="text-gray-600">Trusted by farmers and buyers across Kenya</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600 text-sm">All produce is verified for quality and freshness</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fair Prices</h3>
              <p className="text-gray-600 text-sm">Direct from farmers, no middlemen markup</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Payments</h3>
              <p className="text-gray-600 text-sm">Safe M-Pesa transactions with instant confirmation</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
