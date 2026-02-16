import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CrewService {
    constructor(private prisma: PrismaService) { }

    async findAllByProject(projectId: string, query?: { search?: string; department?: string }) {
        const where: Prisma.CrewMemberWhereInput = { projectId };
        if (query?.department) where.department = query.department;
        if (query?.search) {
            where.OR = [
                { name: { contains: query.search, mode: 'insensitive' } },
                { role: { contains: query.search, mode: 'insensitive' } },
            ];
        }
        return this.prisma.crewMember.findMany({ where, orderBy: [{ department: 'asc' }, { name: 'asc' }] });
    }

    async findOne(id: string) {
        const member = await this.prisma.crewMember.findUnique({ where: { id } });
        if (!member) throw new NotFoundException('Crew member not found');
        return member;
    }

    async create(projectId: string, data: Prisma.CrewMemberCreateWithoutProjectInput) {
        return this.prisma.crewMember.create({
            data: { ...data, project: { connect: { id: projectId } } },
        });
    }

    async update(id: string, data: Prisma.CrewMemberUpdateInput) {
        await this.findOne(id);
        return this.prisma.crewMember.update({ where: { id }, data });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.crewMember.delete({ where: { id } });
    }
}
