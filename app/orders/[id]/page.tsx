import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function OrderConfirmation({ params }: { params: Promise<{ id: string }> }) {
  const { id: idStr } = await params;
  const id = Number(idStr);
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      listing: { select: { id: true, title: true, price: true } },
      buyer: { select: { id: true, name: true } },
      payment: true,
    },
  });

  if (!order) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <p className="text-sm text-gray-600">Order not found.</p>
        <Link href="/listings" className="text-green-600">Back to listings</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Order Confirmed</h1>
      <div className="rounded border bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Order #{order.id}</div>
            <div className="text-lg font-medium text-gray-900">{order.listing.title}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Quantity</div>
            <div className="font-semibold">{order.quantity}</div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t pt-3">
          <div className="text-sm text-gray-600">Total</div>
          <div className="text-xl font-semibold text-green-700">KSh {order.total.toLocaleString()}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link href={`/listings/${order.listing.id}`} className="rounded border px-4 py-2 hover:bg-gray-50">View listing</Link>
        <Link href="/listings" className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700">Continue shopping</Link>
      </div>
    </main>
  );
}


