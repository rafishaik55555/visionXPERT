import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { SampleService } from '../services/SampleService';
import { SampleDto } from '../dtos/SampleDto';

@Controller('sample')
export class SampleController {
    constructor(private readonly sampleService: SampleService) {}

    @Get(':id')
    async getSampleById(@Param('id') id: string): Promise<SampleDto> {
        // Fetch data using the service and return it as a DTO
        return this.sampleService.getSampleById(id);
    }

    @Post()
    async createSample(@Body() sampleDto: SampleDto): Promise<SampleDto> {
        // Pass the DTO to the service for processing
        return this.sampleService.createSample(sampleDto);
    }
}
