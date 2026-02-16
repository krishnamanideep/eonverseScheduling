import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class CallSheetService {
    constructor(
        private prisma: PrismaService,
        private ai: AiService,
    ) { }

    private readonly include = {
        shootDay: { include: { location: true, scenes: { include: { scene: true } } } },
        castCalls: { include: { cast: true } },
        crewCalls: true,
    };

    async findAllByProject(projectId: string) {
        return this.prisma.callSheet.findMany({
            where: { projectId },
            include: this.include,
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        const cs = await this.prisma.callSheet.findUnique({ where: { id }, include: this.include });
        if (!cs) throw new NotFoundException('Call sheet not found');
        return cs;
    }

    async create(projectId: string, data: any) {
        const { castCalls, crewCalls, ...csData } = data;
        return this.prisma.callSheet.create({
            data: {
                ...csData,
                project: { connect: { id: projectId } },
                shootDay: { connect: { id: data.shootDayId } },
                ...(castCalls?.length && {
                    castCalls: { create: castCalls },
                }),
                ...(crewCalls?.length && {
                    crewCalls: { create: crewCalls },
                }),
            },
            include: this.include,
        });
    }

    async update(id: string, data: any) {
        await this.findOne(id);
        return this.prisma.callSheet.update({ where: { id }, data, include: this.include });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.callSheet.delete({ where: { id } });
    }

    async send(id: string) {
        await this.findOne(id);
        return this.prisma.callSheet.update({
            where: { id },
            data: { status: 'Sent', sentAt: new Date() },
            include: this.include,
        });
    }

    async generateSummary(id: string) {
        const cs = await this.findOne(id);
        const result = await this.ai.generateCallSheetSummary({
            dayNumber: cs.shootDay.dayNumber,
            date: cs.shootDay.date.toISOString(),
            scenes: cs.shootDay.scenes.map(s => ({
                sceneNumber: s.scene.sceneNumber,
                description: s.scene.description,
            })),
            location: cs.shootDay.location?.name,
        });

        return this.prisma.callSheet.update({
            where: { id },
            data: { aiSummary: result.summary, aiSafetyNotes: result.safetyNotes },
            include: this.include,
        });
    }
}
