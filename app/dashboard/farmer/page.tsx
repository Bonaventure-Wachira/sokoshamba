import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Onboarding from "@/app/components/Onboarding";

export default async function FarmerDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <p className="text-sm">You must be signed in to view this page.</p>
        <Link className="text-green-600" href="/auth/login">Sign in</Link>
      </main>
    );
  }

  const myListings = await prisma.listing.findMany({
    where: {},
    orderBy: { createdAt: 'desc' },
    take: 5,
    select: { id: true, title: true, price: true, quantity: true, createdAt: true }
  });

  return (
    <main className="mx-auto max-w-5xl p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Farmer Dashboard</h1>
      <Onboarding />
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/listings" className="rounded border p-4 hover:bg-green-50">My Listings</Link>
        <Link href="/orders" className="rounded border p-4 hover:bg-green-50">Orders</Link>
        <Link href="/listings/new" className="rounded border p-4 hover:bg-green-50">Create Listing</Link>
      </div>
      <div className="rounded border bg-white p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium">Recent listings</h2>
          <Link href="/listings" className="text-green-600 text-sm">View all</Link>
        </div>
        {myListings.length === 0 ? (
          <p className="text-sm text-gray-600">No listings yet.</p>
        ) : (
          <ul className="divide-y">
            {myListings.map(l => (
              <li key={l.id} className="py-2 flex items-center justify-between">
                <Link href={`/listings/${l.id}`} className="font-medium text-gray-900 hover:text-green-700">
                  {l.title}
                </Link>
                <div className="text-sm text-gray-600">KSh {l.price.toLocaleString()} · {l.quantity} units</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}


