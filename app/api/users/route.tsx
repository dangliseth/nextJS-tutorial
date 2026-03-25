import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/prisma/client";
import { auth } from "@/app/auth";

export async function GET(request: NextRequest) {
  const users = await prisma.user.findMany();
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const user = await prisma.user.findUnique({
    where: { email: body.email },
  });

  if (user)
    return NextResponse.json({ error: "user already exists" }, { status: 401 });

  const newUser = await prisma.user.create({
    data: { name: body.name, email: body.email },
  });

  return NextResponse.json(newUser, { status: 201 });
}
