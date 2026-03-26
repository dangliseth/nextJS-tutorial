import { NextRequest, NextResponse } from "next/server";
import { signInSchema } from "../auth/signInSchema";
import { prisma } from "@/prisma/client";
import bcrypt from "bcrypt";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const valid = signInSchema.safeParse(body);

  if (!valid.success)
    return NextResponse.json({ error: "Error" }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { email: body.email } });

  if (user)
    return NextResponse.json(
      { error: "User already exists." },
      { status: 400 },
    );

  const pwHash = await bcrypt.hash(body.password, 10);

  const newUser = await prisma.user.create({
    data: {
      email: body.email,
      hashedPassword: pwHash,
    },
  });

  return NextResponse.json({ email: body.email });
}
