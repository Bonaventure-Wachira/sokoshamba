import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface ListingPageProps {
  params: { id: string };
}

export default async function ListingPage({ params }: ListingPageProps) {
  const listing = await prisma.listing.findUnique({
    where: { id: Number(params.id) },
    include: {
      farmer: { select: { name: true } },
      farm: { select: { name: true, location: true } },
    },
  });

  if (!listing) {
    return <div className="p-6 text-red-600">Listing not found</div>;
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{listing.title}</h1>
      <p className="text-gray-700 mb-2">{listing.description}</p>
      <p className="font-semibold">Price: KSh {listing.price}</p>
      <p>Quantity: {listing.quantity}</p>
      <p className="mt-2 text-sm text-gray-500">
        Farmer: {listing.farmer.name}  
        {listing.farm && ` | Farm: ${listing.farm.name} (${listing.farm.location})`}
      </p>
    </div>
  );
}

