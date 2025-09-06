import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const runtime = 'nodejs';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const minPrice = Number(searchParams.get('minPrice') || '') || undefined;
    const maxPrice = Number(searchParams.get('maxPrice') || '') || undefined;
    const sort = searchParams.get('sort') || 'new';
    const location = searchParams.get('location') || undefined;

    const listings = await prisma.listing.findMany({
      where: {
        ...(minPrice || maxPrice ? { price: { gte: minPrice, lte: maxPrice } } : {}),
        ...(category ? { category: category as any } : {}),
        ...(location ? { location: { contains: location } } : {}),
        status: 'ACTIVE' as any,
      },
      include: {
        farmer: {
          select: { id: true, name: true },
        },
        farm: {
          select: { id: true, name: true, location: true },
        },
      },
      orderBy: sort === 'price_asc' ? { price: 'asc' } : sort === 'price_desc' ? { price: 'desc' } : { createdAt: 'desc' },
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

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const role = (session.user as any)?.role;
    if (role !== 'FARMER') {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    const farmerId = Number((session.user as any)?.id);
    if (!farmerId || Number.isNaN(farmerId)) {
      return NextResponse.json({ error: "Invalid user id in session" }, { status: 400 });
    }

    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      const form = await (req as any).formData();
      const title = String(form.get('title') || '')
      const description = String(form.get('description') || '')
      const price = Number(form.get('price'))
      const quantity = Number(form.get('quantity'))
      const unitRaw = String(form.get('unit') ?? '')
      const allowedUnits = new Set(['KG','G','BAG','PIECE','TON'])
      const unit = allowedUnits.has(unitRaw) ? unitRaw : 'KG'
      const file = form.get('image') as File | null
      const categoryRaw = String(form.get('category') ?? '')
      const allowedCategories = new Set(['MAIZE','BEANS','VEGETABLES','FRUITS'])
      const category = allowedCategories.has(categoryRaw) ? categoryRaw : 'MAIZE'
      const location = String(form.get('location') || '')

      if (!title || !description || !price || !quantity) {
        return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
      }

      let imageUrl: string | undefined
      if (file && typeof file.arrayBuffer === 'function') {
        const bytes = Buffer.from(await file.arrayBuffer())
        const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9_.-]/g, '')}`
        const fs = await import('fs')
        const path = await import('path')
        const uploadDir = path.join(process.cwd(), 'public', 'uploads')
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })
        const filepath = path.join(uploadDir, filename)
        fs.writeFileSync(filepath, bytes)
        imageUrl = `/uploads/${filename}`
      }

      const data: any = {
        title,
        description,
        price,
        quantity,
        imageUrl,
        farmer: { connect: { id: farmerId } },
      }
      data.unit = unit as any
      data.category = category as any
      if (location) data.location = location
      const listing = await prisma.listing.create({
        data,
        include: { farmer: { select: { id: true, name: true } }, farm: { select: { id: true, name: true, location: true } } },
      })
      return NextResponse.json(listing, { status: 201 })
    }

    const { title, description, price, quantity, unit: unitJson, farmId, imageUrl, category: categoryJson, location } = await req.json();
    if (!title || !description || typeof price !== 'number' || typeof quantity !== 'number') {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    // farmerId already validated above

    const allowedUnits = new Set(['KG','G','BAG','PIECE','TON'])
    const unit = allowedUnits.has(unitJson) ? unitJson : 'KG'
    const allowedCategories = new Set(['MAIZE','BEANS','VEGETABLES','FRUITS'])
    const category = allowedCategories.has(categoryJson) ? categoryJson : 'MAIZE'

    const data: any = {
      title,
      description,
      price,
      quantity,
      imageUrl,
      farmer: { connect: { id: farmerId } },
      ...(farmId ? { farm: { connect: { id: farmId } } } : {}),
    }
    data.unit = unit
    data.category = category
    if (location) data.location = location
    const listing = await prisma.listing.create({
      data,
      include: {
        farmer: { select: { id: true, name: true } },
        farm: { select: { id: true, name: true, location: true } },
      },
    });

    return NextResponse.json(listing, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create listing", details: String(error) },
      { status: 500 }
    );
  }
}
