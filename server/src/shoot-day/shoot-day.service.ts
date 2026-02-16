import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AiService } from '../ai/ai.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ShootDayService {
    constructor(
        private prisma: PrismaService,
        private ai: AiService,
    ) { }

    private readonly include = {
        location: true,
        scenes: {
            include: { scene: { include: { location: true, cast: { include: { cast: true } } } } },
            orderBy: { sortOrder: 'asc' as const },
        },
    };

    async findAllByProject(projectId: string) {
        return this.prisma.shootDay.findMany({
            where: { projectId },
            include: this.include,
            orderBy: { dayNumber: 'asc' },
        });
    }

    async findOne(id: string) {
        const day = await this.prisma.shootDay.findUnique({ where: { id }, include: this.include });
        if (!day) throw new NotFoundException('Shoot day not found');
        return day;
    }

    async create(projectId: string, data: any) {
        return this.prisma.shootDay.create({
            data: {
                ...data,
                date: new Date(data.date),
                project: { connect: { id: projectId } },
                ...(data.locationId && { location: { connect: { id: data.locationId } } }),
            },
            include: this.include,
        });
    }

    async update(id: string, data: any) {
        await this.findOne(id);
        const updateData: any = { ...data };
        if (data.date) updateData.date = new Date(data.date);
        return this.prisma.shootDay.update({ where: { id }, data: updateData, include: this.include });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.shootDay.delete({ where: { id } });
    }

    async assignScene(id: string, sceneId: string) {
        const day = await this.findOne(id);
        const maxSort = day.scenes.length;
        await this.prisma.shootDayScene.create({
            data: { shootDayId: id, sceneId, sortOrder: maxSort },
        });
        return this.findOne(id);
    }

    async unassignScene(id: string, sceneId: string) {
        await this.prisma.shootDayScene.delete({
            where: { shootDayId_sceneId: { shootDayId: id, sceneId } },
        });
        return this.findOne(id);
    }

    async reorderScenes(id: string, sceneIds: string[]) {
        await this.findOne(id);
        await this.prisma.$transaction(
            sceneIds.map((sceneId, index) =>
                this.prisma.shootDayScene.update({
                    where: { shootDayId_sceneId: { shootDayId: id, sceneId } },
                    data: { sortOrder: index },
                }),
            ),
        );
        return this.findOne(id);
    }

    async optimize(id: string) {
        const day = await this.findOne(id);
        const result = await this.ai.optimizeSchedule({
            dayNumber: day.dayNumber,
            scenes: day.scenes.map(s => ({
                sceneNumber: s.scene.sceneNumber,
                intExt: s.scene.intExt,
                dayNight: s.scene.dayNight,
                pages: s.scene.pages,
                description: s.scene.description,
            })),
        });

        await this.prisma.shootDay.update({
            where: { id },
            data: {
                aiScheduleNotes: result.notes,
                aiEstimatedWrap: result.estimatedWrap,
            },
        });

        return { ...result, shootDay: await this.findOne(id) };
    }

    async detectConflicts(projectId: string) {
        const days = await this.findAllByProject(projectId);
        const mapped = days.map(d => ({
            dayNumber: d.dayNumber,
            date: d.date.toISOString(),
            locationId: d.locationId || undefined,
            scenes: d.scenes.map(s => ({
                sceneNumber: s.scene.sceneNumber,
                cast: s.scene.cast.map(c => ({ name: c.cast.name })),
                locationId: s.scene.locationId || undefined,
            })),
        }));
        return this.ai.detectConflicts(mapped);
    }
}
