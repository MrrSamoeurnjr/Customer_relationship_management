import { PrismaClient } from '@prisma/client';

// Singleton Prisma Client
const prisma = globalThis.prisma || new PrismaClient({
  log: ['query', 'error', 'info', 'warn'], // Enable logging for debugging
});

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;

export default prisma;