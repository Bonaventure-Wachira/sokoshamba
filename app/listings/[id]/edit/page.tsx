import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/login');
  const listing = await prisma.listing.findUnique({ where: { id: Number(id) } });
  if (!listing) redirect('/listings/mine');
  if (Number((session.user as any)?.id) !== listing.farmerId) redirect('/listings/mine');

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold text-gray-900 mb-4">Edit Listing</h1>
      <p className="text-sm text-gray-600">Editing coming soon. For now, delete and recreate if needed.</p>
    </main>
  );
}


