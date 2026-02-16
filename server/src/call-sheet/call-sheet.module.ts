import { Module } from '@nestjs/common';
import { CallSheetController } from './call-sheet.controller';
import { CallSheetService } from './call-sheet.service';

@Module({
    controllers: [CallSheetController],
    providers: [CallSheetService],
})
export class CallSheetModule { }
