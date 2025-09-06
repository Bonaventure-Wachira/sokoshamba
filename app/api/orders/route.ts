import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        buyer: { select: { id: true, name: true } },
        listing: { select: { id: true, title: true, price: true } },
        payment: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders);
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to fetch orders", details: String(e) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const role = (session.user as any)?.role;
    if (role !== 'BUYER') return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { listingId, quantity } = await req.json();

    if (
      !listingId ||
      typeof quantity !== "number" ||
      quantity <= 0
    ) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const listing = await prisma.listing.findUnique({
      where: { id: listingId },
    });
    if (!listing)
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    if (listing.quantity < quantity) {
      return NextResponse.json(
        { error: "Insufficient stock" },
        { status: 400 }
      );
    }

    const total = listing.price * quantity;

    const order = await prisma.$transaction(async (tx) => {
      const createdOrder = await tx.order.create({
        data: {
          quantity,
          total,
          status: "PENDING",
          buyer: { connect: { id: Number(session.user.id) } },
          listing: { connect: { id: listingId } },
        },
      });

      await tx.listing.update({
        where: { id: listingId },
        data: { quantity: { decrement: quantity } },
      });

      return createdOrder;
    });

    return NextResponse.json(order, { status: 201 });
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to create order", details: String(e) },
      { status: 500 }
    );
  }
}
