import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteListing from "./DeleteListing";

export default async function MyListingsPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="text-sm">You must be signed in.</p>
        <Link href="/auth/login" className="text-green-600">Sign in</Link>
      </main>
    );
  }
  const role = (session.user as any)?.role;
  if (role !== 'FARMER') {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="text-sm text-gray-600">Only farmers can manage listings.</p>
        <Link href="/listings" className="text-green-600">Browse listings</Link>
      </main>
    );
  }

  const farmerId = Number((session.user as any)?.id);
  const listings = await prisma.listing.findMany({
    where: { farmerId },
    orderBy: { createdAt: 'desc' },
    select: { id: true, title: true, price: true, quantity: true, status: true, createdAt: true },
  });

  return (
    <main className="mx-auto max-w-6xl p-6 space-y-4">
      <div className="rounded-xl border bg-white shadow-sm px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">My Listings</h1>
          <p className="text-sm text-gray-600">Manage your produce and keep stock updated</p>
        </div>
        <Link href="/listings/new" className="rounded-lg px-4 py-2 shadow-sm btn-primary">Create Listing</Link>
      </div>
      {listings.length === 0 ? (
        <div className="rounded border bg-white p-6 text-center">
          <p className="text-sm text-gray-600">You haven't created any listings yet.</p>
          <Link href="/listings/new" className="mt-3 inline-block rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700">Create your first listing</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="min-w-full text-sm text-gray-900">
            <thead className="bg-white text-left sticky top-0 z-10 border-b">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold text-gray-700">Title</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-700">Price</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-700">Qty</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-xs font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((l) => (
                <tr key={l.id} className="border-t hover:bg-gray-50/50">
                  <td className="px-4 py-3 text-gray-900">
                    <div className="flex flex-col">
                      <Link href={`/listings/${l.id}`} className="text-gray-900 font-medium hover:text-green-700">{l.title}</Link>
                      <span className="text-xs text-gray-500">#{l.id}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">KSh {l.price.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-900">{l.quantity}</td>
                  <td className="px-4 py-3 capitalize">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${String(l.status) === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
                      {String(l.status).toLowerCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-900">
                    <div className="flex items-center gap-2 text-xs">
                      <Link href={`/listings/${l.id}`} className="rounded border px-2 py-1 hover:bg-gray-50 text-gray-900">View</Link>
                      <Link href={`/listings/${l.id}/edit`} className="rounded border px-2 py-1 hover:bg-gray-50 text-gray-900">Edit</Link>
                      <DeleteListing id={l.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}


