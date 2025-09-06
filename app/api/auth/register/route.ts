import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, role, phone } = await request.json()

    // Validate required fields
    if (!name || !email || !password || !role || !phone) {
      return NextResponse.json(
        { error: "Name, email, password, phone, and role are required" },
        { status: 400 }
      )
    }

    // Check if user already exists (email)
    const existingByEmail = await prisma.user.findUnique({
      where: { email }
    })

    if (existingByEmail) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      )
    }

    // Check if phone already used
    const existingByPhone = await prisma.user.findUnique({
      where: { phone }
    })
    if (existingByPhone) {
      return NextResponse.json(
        { error: "User with this phone already exists" },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        phone,
      }
    })

    // Return user without password
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json(
      { message: "User created successfully", user: userWithoutPassword },
      { status: 201 }
    )
  } catch (error: any) {
    console.error("Registration error:", error)
    const message = typeof error?.message === 'string' ? error.message : 'Internal server error'
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
