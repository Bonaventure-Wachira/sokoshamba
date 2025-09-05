import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// This is a stub to simulate an M-Pesa callback updating payment status
export async function POST(req: Request) {
  try {
    const { orderId, status } = await req.json();

    if (!orderId || !status) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { payment: true },
    });
    if (!order || !order.payment) {
      return NextResponse.json(
        { error: "Payment not found for order" },
        { status: 404 }
      );
    }

    const payment = await prisma.payment.update({
      where: { id: order.payment.id },
      data: { status },
    });

    // Optionally set order status
    if (status === "SUCCESS") {
      await prisma.order.update({
        where: { id: orderId },
        data: { status: "PAID" },
      });
    }

    return NextResponse.json(payment);
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to process callback", details: String(e) },
      { status: 500 }
    );
  }
}
