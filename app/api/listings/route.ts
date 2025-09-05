import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const listings = await prisma.listing.findMany({
      include: {
        farmer: {
          select: { id: true, name: true },
        },
        farm: {
          select: { id: true, name: true, location: true },
        },
      },
    });

    return NextResponse.json(listings);
  } catch (error) {
    console.error("❌ Error in GET /api/listings:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: String(error) },
      { status: 500 }
    );
  }
}
