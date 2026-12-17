import { Controller, Post, Get, Param, ParseIntPipe, Body, Query, DefaultValuePipe, ParseUUIDPipe, ParseBoolPipe, ParseFloatPipe, UseFilters, HttpException } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { PositiveIdPipe } from './pipes/positive-id.pipe';
import { ParseAgePipe } from './pipes/parse-age.pipe';
import { HttpExceptionFilter } from '../common/filters/http-exception.filter';

@Controller('patients')
export class PatientsController {
    constructor(private readonly patientsService: PatientsService) { }

    @Post()
    createPatient(@Body() body: CreatePatientDto) {
        return this.patientsService.create(body);
    }


    @Get()
    findAll(
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe)
        limit: number,
    ) {
        return this.patientsService.findAll();
    }

    // @Get(':id')
    // findOne(@Param('id', ParseIntPipe) id: number) {
    //     return this.patientsService.findOne(id);
    // }

    // @Get(':id')
    // findOne(@Param('id', ParseIntPipe, PositiveIdPipe) id: number,) {
    //     return this.patientsService.findOne(id);
    // }

    @UseFilters(HttpExceptionFilter)
    @Get(':id')
    findOne(
        @Param('id', ParseIntPipe, PositiveIdPipe) id: number,
    ) {
        return this.patientsService.findOne(id);
    }

    @Get('status')
    checkStatus(@Query('active', ParseBoolPipe) active: boolean,
    ) {
        return {
            active, type: typeof active,
        };
    }

    @Get('average')
    getAverage(
        @Query('age', ParseFloatPipe) age: number,
    ) {
        return {
            age,
            type: typeof age,
        };
    }

    @Get('/age/:age')
    findPatientByAge(@Param('age', ParseAgePipe) age: number,) {
        return this.patientsService.findPatientByAge(age);
    }


}