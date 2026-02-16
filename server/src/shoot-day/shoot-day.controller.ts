import { Controller, Get, Post, Put, Delete, Patch, Param, Body } from '@nestjs/common';
import { ShootDayService } from './shoot-day.service';

@Controller('shoot-days')
export class ShootDayController {
    constructor(private shootDayService: ShootDayService) { }

    @Get('project/:projectId')
    findAll(@Param('projectId') projectId: string) {
        return this.shootDayService.findAllByProject(projectId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.shootDayService.findOne(id);
    }

    @Post('project/:projectId')
    create(@Param('projectId') projectId: string, @Body() body: any) {
        return this.shootDayService.create(projectId, body);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.shootDayService.update(id, body);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.shootDayService.remove(id);
    }

    @Post(':id/assign')
    assignScene(@Param('id') id: string, @Body('sceneId') sceneId: string) {
        return this.shootDayService.assignScene(id, sceneId);
    }

    @Post(':id/unassign')
    unassignScene(@Param('id') id: string, @Body('sceneId') sceneId: string) {
        return this.shootDayService.unassignScene(id, sceneId);
    }

    @Patch(':id/reorder')
    reorderScenes(@Param('id') id: string, @Body('sceneIds') sceneIds: string[]) {
        return this.shootDayService.reorderScenes(id, sceneIds);
    }

    @Post(':id/optimize')
    optimize(@Param('id') id: string) {
        return this.shootDayService.optimize(id);
    }

    @Post('project/:projectId/conflicts')
    detectConflicts(@Param('projectId') projectId: string) {
        return this.shootDayService.detectConflicts(projectId);
    }
}
