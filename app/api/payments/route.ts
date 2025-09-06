import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { orderId, amount, method } = await req.json();

    if (!orderId || typeof amount !== "number" || amount <= 0) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { payment: true },
    });
    if (!order)
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    if (order.payment)
      return NextResponse.json(
        { error: "Payment already exists for this order" },
        { status: 400 }
      );
    if (amount !== order.total)
      return NextResponse.json(
        { error: "Amount must match order total" },
        { status: 400 }
      );

    const payment = await prisma.payment.create({
      data: {
        amount,
        method: (method || "MPESA"),
        status: "INITIATED",
        order: { connect: { id: orderId } },
      },
    });

    // Stub: initiate gateway here
    return NextResponse.json(payment, { status: 201 });
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to create payment", details: String(e) },
      { status: 500 }
    );
  }
}
