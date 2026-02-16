import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AiModule } from './ai/ai.module';
import { ProjectModule } from './project/project.module';
import { SceneModule } from './scene/scene.module';
import { ShootDayModule } from './shoot-day/shoot-day.module';
import { CallSheetModule } from './call-sheet/call-sheet.module';
import { CastModule } from './cast/cast.module';
import { CrewModule } from './crew/crew.module';
import { LocationModule } from './location/location.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
        PrismaModule,
        AiModule,
        ProjectModule,
        SceneModule,
        ShootDayModule,
        CallSheetModule,
        CastModule,
        CrewModule,
        LocationModule,
    ],
})
export class AppModule { }
