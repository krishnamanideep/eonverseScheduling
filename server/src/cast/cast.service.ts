import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CastService {
    constructor(private prisma: PrismaService) { }

    async findAllByProject(projectId: string, query?: { search?: string }) {
        const where: Prisma.CastMemberWhereInput = { projectId };
        if (query?.search) {
            where.OR = [
                { name: { contains: query.search, mode: 'insensitive' } },
                { role: { contains: query.search, mode: 'insensitive' } },
            ];
        }
        return this.prisma.castMember.findMany({ where, orderBy: { name: 'asc' } });
    }

    async findOne(id: string) {
        const member = await this.prisma.castMember.findUnique({ where: { id } });
        if (!member) throw new NotFoundException('Cast member not found');
        return member;
    }

    async create(projectId: string, data: Prisma.CastMemberCreateWithoutProjectInput) {
        return this.prisma.castMember.create({
            data: { ...data, project: { connect: { id: projectId } } },
        });
    }

    async update(id: string, data: Prisma.CastMemberUpdateInput) {
        await this.findOne(id);
        return this.prisma.castMember.update({ where: { id }, data });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.castMember.delete({ where: { id } });
    }
}
