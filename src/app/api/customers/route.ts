import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

// Singleton Prisma Client
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}
const prisma = global.prisma || new PrismaClient();
if (process.env.NODE_ENV !== 'production') global.prisma = prisma;

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'user') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  console.log('Prisma Client models:', Object.keys(prisma)); // Debug log
  const customers = await prisma.customers.findMany({
    where: { user_id: Number(session.user.id) },
  });
  return NextResponse.json(customers);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'user') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { name, email, phone, company, status } = await request.json();
  const customer = await prisma.customers.create({
    data: {
      user_id: Number(session.user.id),
      name,
      email,
      phone,
      company,
      status,
    },
  });
  return NextResponse.json(customer, { status: 201 });
}