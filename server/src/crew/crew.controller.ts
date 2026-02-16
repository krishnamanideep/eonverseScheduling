import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { CrewService } from './crew.service';

@Controller('crew')
export class CrewController {
    constructor(private crewService: CrewService) { }

    @Get('project/:projectId')
    findAll(@Param('projectId') projectId: string, @Query() query: { search?: string; department?: string }) {
        return this.crewService.findAllByProject(projectId, query);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.crewService.findOne(id);
    }

    @Post('project/:projectId')
    create(@Param('projectId') projectId: string, @Body() body: any) {
        return this.crewService.create(projectId, body);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.crewService.update(id, body);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.crewService.remove(id);
    }
}
