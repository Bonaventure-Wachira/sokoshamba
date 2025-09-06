import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import Onboarding from "@/app/components/Onboarding";

export default async function BuyerDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <p className="text-sm">You must be signed in to view this page.</p>
        <Link className="text-green-600" href="/auth/login">Sign in</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Buyer Dashboard</h1>
      <Onboarding />
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/listings" className="rounded border p-4 hover:bg-green-50">Browse Listings</Link>
        <Link href="/orders" className="rounded border p-4 hover:bg-green-50">My Orders</Link>
      </div>
    </main>
  );
}


