import { prisma } from "@/lib/prisma";

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      buyer: { select: { id: true, name: true } },
      listing: { select: { id: true, title: true, price: true } },
      payment: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto max-w-3xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Orders</h1>
      {orders.length === 0 ? (
        <p className="text-sm text-gray-600">No orders yet.</p>
      ) : (
        <div className="overflow-x-auto rounded border">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="px-3 py-2">Order #</th>
                <th className="px-3 py-2">Buyer</th>
                <th className="px-3 py-2">Listing</th>
                <th className="px-3 py-2">Qty</th>
                <th className="px-3 py-2">Total</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Payment</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t">
                  <td className="px-3 py-2">{o.id}</td>
                  <td className="px-3 py-2">{o.buyer?.name ?? "-"}</td>
                  <td className="px-3 py-2">{o.listing?.title ?? "-"}</td>
                  <td className="px-3 py-2">{o.quantity}</td>
                  <td className="px-3 py-2">KES {o.total.toFixed(2)}</td>
                  <td className="px-3 py-2">{o.status}</td>
                  <td className="px-3 py-2">
                    {o.payment ? o.payment.status : "—"}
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
