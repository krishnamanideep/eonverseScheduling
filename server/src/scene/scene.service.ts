import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AiService } from '../ai/ai.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class SceneService {
    constructor(
        private prisma: PrismaService,
        private ai: AiService,
    ) { }

    async findAllByProject(projectId: string, query?: { status?: string; search?: string }) {
        const where: Prisma.SceneWhereInput = { projectId };
        if (query?.status) where.status = query.status;
        if (query?.search) {
            where.OR = [
                { description: { contains: query.search, mode: 'insensitive' } },
                { sceneNumber: { contains: query.search, mode: 'insensitive' } },
            ];
        }
        return this.prisma.scene.findMany({
            where,
            include: { location: true, cast: { include: { cast: true } } },
            orderBy: { sortOrder: 'asc' },
        });
    }

    async findOne(id: string) {
        const scene = await this.prisma.scene.findUnique({
            where: { id },
            include: { location: true, cast: { include: { cast: true } }, project: true },
        });
        if (!scene) throw new NotFoundException('Scene not found');
        return scene;
    }

    async create(projectId: string, data: Prisma.SceneCreateWithoutProjectInput & { castIds?: string[] }) {
        const { castIds, ...sceneData } = data;
        return this.prisma.scene.create({
            data: {
                ...sceneData,
                project: { connect: { id: projectId } },
                ...(castIds?.length && {
                    cast: { create: castIds.map(castId => ({ castId })) },
                }),
            },
            include: { location: true, cast: { include: { cast: true } } },
        });
    }

    async update(id: string, data: Prisma.SceneUpdateInput & { castIds?: string[] }) {
        await this.findOne(id);
        const { castIds, ...sceneData } = data;
        if (castIds) {
            await this.prisma.sceneCast.deleteMany({ where: { sceneId: id } });
            await this.prisma.sceneCast.createMany({
                data: castIds.map(castId => ({ sceneId: id, castId })),
            });
        }
        return this.prisma.scene.update({
            where: { id },
            data: sceneData,
            include: { location: true, cast: { include: { cast: true } } },
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.scene.delete({ where: { id } });
    }

    async bulkDelete(ids: string[]) {
        return this.prisma.scene.deleteMany({ where: { id: { in: ids } } });
    }

    async analyze(id: string) {
        const scene = await this.prisma.scene.findUnique({
            where: { id },
            include: { cast: { include: { cast: true } } },
        });
        if (!scene) throw new NotFoundException('Scene not found');

        const analysis = await this.ai.analyzeScene({
            sceneNumber: scene.sceneNumber,
            intExt: scene.intExt,
            dayNight: scene.dayNight,
            description: scene.description,
            pages: scene.pages,
            cast: scene.cast.map(sc => ({ name: sc.cast.name })),
            props: scene.props,
            vehicles: scene.vehicles,
            specialEquipment: scene.specialEquipment,
        });

        return this.prisma.scene.update({
            where: { id },
            data: {
                aiComplexity: analysis.complexity,
                aiSetupTime: analysis.setupTime,
                aiCoverage: analysis.coverage,
                aiRiskFactors: analysis.riskFactors,
                aiMoodTone: analysis.moodTone,
            },
            include: { location: true, cast: { include: { cast: true } } },
        });
    }

    async breakdown(text: string) {
        return this.ai.breakdownScript(text);
    }
}
