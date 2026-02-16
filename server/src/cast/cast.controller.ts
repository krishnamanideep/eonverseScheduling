import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { CastService } from './cast.service';

@Controller('cast')
export class CastController {
    constructor(private castService: CastService) { }

    @Get('project/:projectId')
    findAll(@Param('projectId') projectId: string, @Query() query: { search?: string }) {
        return this.castService.findAllByProject(projectId, query);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.castService.findOne(id);
    }

    @Post('project/:projectId')
    create(@Param('projectId') projectId: string, @Body() body: any) {
        return this.castService.create(projectId, body);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.castService.update(id, body);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.castService.remove(id);
    }
}
