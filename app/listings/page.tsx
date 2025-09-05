// app/listings/page.tsx
import React from "react";

async function getListings() {
  try {
    const res = await fetch("http://localhost:3000/api/listings", {
      cache: "no-store", // always fetch fresh data
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch listings: ${res.statusText}`);
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching listings:", error);
    return [];
  }
}

export default async function ListingsPage() {
  const listings = await getListings();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">🌽 Listings</h1>

      {listings.length === 0 ? (
        <p className="text-gray-500">No listings available.</p>
      ) : (
        <ul className="grid gap-4">
          {listings.map((listing: any) => (
            <li
              key={listing.id}
              className="p-4 border rounded-lg shadow-sm bg-white"
            >
              <h2 className="text-lg font-semibold">{listing.title}</h2>
              <p className="text-gray-600">{listing.description}</p>
              <p className="font-medium mt-2">💰 {listing.price} KES</p>
              <p className="text-sm text-gray-500">
                Quantity: {listing.quantity}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
