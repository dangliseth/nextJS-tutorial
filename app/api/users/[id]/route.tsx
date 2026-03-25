import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/prisma/client";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: { id: parseInt(id) },
  });

  if (!user)
    return NextResponse.json({ error: "user not found" }, { status: 400 });
  return NextResponse.json(user);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const body = await request.json();

  const { id } = await params;
  const user = await prisma.user.findUnique({ where: { id: parseInt(id) } });

  if (!user)
    return NextResponse.json({ error: "user does not exist" }, { status: 404 });

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: { name: body.name, email: body.email },
  });

  return NextResponse.json(updatedUser);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const user = await prisma.user.findUnique({ where: { id: parseInt(id) } });

  if (!user)
    return NextResponse.json({ error: "user does not exist" }, { status: 404 });

  await prisma.user.delete({where: {id: user.id}});

  return NextResponse.json({})
}
