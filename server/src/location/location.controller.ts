import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { LocationService } from './location.service';

@Controller('locations')
export class LocationController {
    constructor(private locationService: LocationService) { }

    @Get('project/:projectId')
    findAll(@Param('projectId') projectId: string) {
        return this.locationService.findAllByProject(projectId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.locationService.findOne(id);
    }

    @Post('project/:projectId')
    create(@Param('projectId') projectId: string, @Body() body: any) {
        return this.locationService.create(projectId, body);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.locationService.update(id, body);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.locationService.remove(id);
    }
}
