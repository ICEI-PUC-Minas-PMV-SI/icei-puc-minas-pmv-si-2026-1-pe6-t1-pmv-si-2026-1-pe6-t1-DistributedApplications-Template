import { prisma } from '@/lib/prisma';

export async function getAllAuthors() {
    return prisma.author.findMany();
}

export async function createAuthor() {
  return prisma.author.create({
    data: {
      name: 'John Ronald Reuel Tolkien',
    },
  });
}
