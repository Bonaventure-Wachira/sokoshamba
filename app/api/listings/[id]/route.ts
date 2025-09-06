import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = 'nodejs';

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const role = (session.user as any)?.role;
    if (role !== 'FARMER') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const { id: idStr } = await params;
    const id = Number(idStr);
    if (!id) return NextResponse.json({ error: 'Invalid id' }, { status: 400 });

    const listing = await prisma.listing.findUnique({ where: { id }, select: { farmerId: true } });
    if (!listing) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    const farmerId = Number((session.user as any)?.id);
    if (listing.farmerId !== farmerId) return NextResponse.json({ error: 'Not your listing' }, { status: 403 });

    // Optional: refuse delete if there are orders
    const ordersCount = await prisma.order.count({ where: { listingId: id } });
    if (ordersCount > 0) return NextResponse.json({ error: 'Cannot delete listing with existing orders' }, { status: 400 });

    await prisma.listing.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to delete', details: String(e) }, { status: 500 });
  }
}


