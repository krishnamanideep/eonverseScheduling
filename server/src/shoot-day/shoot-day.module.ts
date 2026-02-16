import { Module } from '@nestjs/common';
import { ShootDayController } from './shoot-day.controller';
import { ShootDayService } from './shoot-day.service';

@Module({
    controllers: [ShootDayController],
    providers: [ShootDayService],
    exports: [ShootDayService],
})
export class ShootDayModule { }
