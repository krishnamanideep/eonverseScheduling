import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { SceneService } from './scene.service';

@Controller('scenes')
export class SceneController {
    constructor(private sceneService: SceneService) { }

    @Get('project/:projectId')
    findAll(@Param('projectId') projectId: string, @Query() query: { status?: string; search?: string }) {
        return this.sceneService.findAllByProject(projectId, query);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.sceneService.findOne(id);
    }

    @Post('project/:projectId')
    create(@Param('projectId') projectId: string, @Body() body: any) {
        return this.sceneService.create(projectId, body);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.sceneService.update(id, body);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.sceneService.remove(id);
    }

    @Post('bulk-delete')
    bulkDelete(@Body('ids') ids: string[]) {
        return this.sceneService.bulkDelete(ids);
    }

    @Post(':id/analyze')
    analyze(@Param('id') id: string) {
        return this.sceneService.analyze(id);
    }

    @Post('breakdown')
    breakdown(@Body('text') text: string) {
        return this.sceneService.breakdown(text);
    }
}
