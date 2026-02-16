import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProjectService {
    constructor(private prisma: PrismaService) { }

    async findOne(id: string) {
        const project = await this.prisma.project.findUnique({ where: { id } });
        if (!project) throw new NotFoundException('Project not found');
        return project;
    }

    async update(id: string, data: Prisma.ProjectUpdateInput) {
        await this.findOne(id);
        return this.prisma.project.update({ where: { id }, data });
    }

    async dashboard(id: string) {
        await this.findOne(id);
        const [scenes, shootDays, callSheets, cast, crew, locations] = await Promise.all([
            this.prisma.scene.count({ where: { projectId: id } }),
            this.prisma.shootDay.count({ where: { projectId: id } }),
            this.prisma.callSheet.count({ where: { projectId: id } }),
            this.prisma.castMember.count({ where: { projectId: id } }),
            this.prisma.crewMember.count({ where: { projectId: id } }),
            this.prisma.location.count({ where: { projectId: id } }),
        ]);
        const completedScenes = await this.prisma.scene.count({ where: { projectId: id, status: 'Completed' } });
        const completedDays = await this.prisma.shootDay.count({ where: { projectId: id, status: 'Completed' } });
        return { scenes, shootDays, callSheets, cast, crew, locations, completedScenes, completedDays };
    }

    async findAll() {
        return this.prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
    }
}
