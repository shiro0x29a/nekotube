import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  tagId?: string;
}

@Injectable()
export class VideosService {
  constructor(private prisma: PrismaService) {}

  async findAll({ page, limit, search, categoryId, tagId }: PaginationParams) {
    const pageNum = page || 1;
    const limitNum = limit || 12;
    const skip = (pageNum - 1) * limitNum;
    const take = limitNum;

    const where: any = {};

    if (search) {
      where.title = { contains: search };
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (tagId) {
      where.tags = { some: { id: tagId } };
    }

    const [videos, total] = await Promise.all([
      this.prisma.video.findMany({
        skip,
        take,
        where,
        include: {
          category: true,
          tags: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.video.count({ where }),
    ]);

    return {
      data: videos,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    };
  }

  async findOne(id: string) {
    return this.prisma.video.findUnique({
      where: { id },
      include: { category: true, tags: true },
    });
  }

  async create(data: any) {
    const { tagIds, ...videoData } = data;
    return this.prisma.video.create({
      data: {
        ...videoData,
        tags: tagIds ? { connect: tagIds.map((id: string) => ({ id })) } : [],
      },
      include: { category: true, tags: true },
    });
  }

  async update(id: string, data: any) {
    const { tagIds, ...videoData } = data;
    return this.prisma.video.update({
      where: { id },
      data: {
        ...videoData,
        tags: tagIds ? { set: tagIds.map((id: string) => ({ id })) } : [],
      },
      include: { category: true, tags: true },
    });
  }

  async delete(id: string) {
    return this.prisma.video.delete({ where: { id } });
  }

  async incrementViews(id: string) {
    return this.prisma.video.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  }
}
