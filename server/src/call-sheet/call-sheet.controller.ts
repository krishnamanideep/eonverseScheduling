import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { CallSheetService } from './call-sheet.service';

@Controller('call-sheets')
export class CallSheetController {
    constructor(private callSheetService: CallSheetService) { }

    @Get('project/:projectId')
    findAll(@Param('projectId') projectId: string) {
        return this.callSheetService.findAllByProject(projectId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.callSheetService.findOne(id);
    }

    @Post('project/:projectId')
    create(@Param('projectId') projectId: string, @Body() body: any) {
        return this.callSheetService.create(projectId, body);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.callSheetService.update(id, body);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.callSheetService.remove(id);
    }

    @Post(':id/send')
    send(@Param('id') id: string) {
        return this.callSheetService.send(id);
    }

    @Post(':id/ai-summary')
    generateSummary(@Param('id') id: string) {
        return this.callSheetService.generateSummary(id);
    }
}
