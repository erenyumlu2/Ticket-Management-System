import { PrismaClient } from '@prisma/client';

// Global Prisma bağlantımızı oluşturuyoruz
const prisma = new PrismaClient();

export default prisma;