import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🧹 Clearing all application data (payments, orders, listings, farms, users)...");
  const result = await prisma.$transaction(async (tx) => {
    const payments = await tx.payment.deleteMany({});
    const orders = await tx.order.deleteMany({});
    const listings = await tx.listing.deleteMany({});
    const farms = await tx.farm.deleteMany({});
    const users = await tx.user.deleteMany({});
    return { payments, orders, listings, farms, users };
  });
  console.log("✅ Deleted:", {
    payments: result.payments.count,
    orders: result.orders.count,
    listings: result.listings.count,
    farms: result.farms.count,
    users: result.users.count,
  });
}

main()
  .catch((e) => {
    console.error("❌ Error clearing data:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


