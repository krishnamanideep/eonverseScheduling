import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class LocationService {
    constructor(private prisma: PrismaService) { }

    async findAllByProject(projectId: string) {
        return this.prisma.location.findMany({ where: { projectId }, orderBy: { name: 'asc' } });
    }

    async findOne(id: string) {
        const location = await this.prisma.location.findUnique({ where: { id } });
        if (!location) throw new NotFoundException('Location not found');
        return location;
    }

    async create(projectId: string, data: Prisma.LocationCreateWithoutProjectInput) {
        return this.prisma.location.create({
            data: { ...data, project: { connect: { id: projectId } } },
        });
    }

    async update(id: string, data: Prisma.LocationUpdateInput) {
        await this.findOne(id);
        return this.prisma.location.update({ where: { id }, data });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.location.delete({ where: { id } });
    }
}
