import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TagsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.tag.findMany({
      include: {
        _count: {
          select: { videos: true },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.tag.findUnique({
      where: { id },
      include: {
        videos: true,
      },
    });
  }

  async findBySlug(slug: string) {
    return this.prisma.tag.findUnique({
      where: { slug },
      include: { videos: true },
    });
  }

  async create(data: { name: string; nameRu: string; slug: string }) {
    return this.prisma.tag.create({ data });
  }

  async update(id: string, data: any) {
    return this.prisma.tag.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.tag.delete({ where: { id } });
  }
}
