import { Controller, Get, Put, Param, Body } from '@nestjs/common';
import { ProjectService } from './project.service';

@Controller('projects')
export class ProjectController {
    constructor(private projectService: ProjectService) { }

    @Get()
    findAll() {
        return this.projectService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.projectService.findOne(id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: Record<string, any>) {
        return this.projectService.update(id, body);
    }

    @Get(':id/dashboard')
    dashboard(@Param('id') id: string) {
        return this.projectService.dashboard(id);
    }
}
