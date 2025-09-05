import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Cleanup to make seed idempotent
  await prisma.$transaction([
    prisma.payment.deleteMany(),
    prisma.order.deleteMany(),
    prisma.listing.deleteMany(),
    prisma.farm.deleteMany(),
    prisma.user.deleteMany(),
  ]);

  // 1. Create sample users (note: phone is required)
  const farmer = await prisma.user.upsert({
    where: { phone: "0712345678" },
    update: { name: "Alice Farmer", email: "alice@example.com", role: Role.FARMER },
    create: {
      name: "Alice Farmer",
      email: "alice@example.com",
      phone: "0712345678",
      role: Role.FARMER,
    },
  });

  const buyer = await prisma.user.upsert({
    where: { phone: "0798765432" },
    update: { name: "Bob Buyer", email: "bob@example.com", role: Role.BUYER },
    create: {
      name: "Bob Buyer",
      email: "bob@example.com",
      phone: "0798765432",
      role: Role.BUYER,
    },
  });

  // 2. Create a farm for the farmer
  const farm = await prisma.farm.create({
    data: {
      name: "Alice's Green Farm",
      location: "Nakuru, Kenya",
      size: 12.5,
      owner: { connect: { id: farmer.id } },
    },
  });

  // 3. Create listings under that farm
  const maizeListing = await prisma.listing.create({
    data: {
      title: "Maize (90kg bag)",
      description: "High quality maize harvested this season.",
      price: 2500,
      quantity: 50,
      farmer: { connect: { id: farmer.id } },
      farm: { connect: { id: farm.id } },
    },
  });

  const beansListing = await prisma.listing.create({
    data: {
      title: "Beans (kg)",
      description: "Premium dry beans.",
      price: 300,
      quantity: 200,
      farmer: { connect: { id: farmer.id } },
      farm: { connect: { id: farm.id } },
    },
  });

  // 4. Buyer places orders for listings
  const order1 = await prisma.order.create({
    data: {
      quantity: 2,
      total: 2500 * 2,
      status: "PENDING",
      buyer: { connect: { id: buyer.id } },
      listing: { connect: { id: maizeListing.id } },
    },
  });

  const order2 = await prisma.order.create({
    data: {
      quantity: 10,
      total: 300 * 10,
      status: "PENDING",
      buyer: { connect: { id: buyer.id } },
      listing: { connect: { id: beansListing.id } },
    },
  });

  // 5. Payments for those orders
  await prisma.payment.create({
    data: {
      amount: order1.total,
      method: "M-Pesa",
      status: "INITIATED",
      order: { connect: { id: order1.id } },
    },
  });

  await prisma.payment.create({
    data: {
      amount: order2.total,
      method: "M-Pesa",
      status: "INITIATED",
      order: { connect: { id: order2.id } },
    },
  });

  console.log("✅ Seeding complete.");
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
