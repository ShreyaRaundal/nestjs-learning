import { Controller, Post, Get, Param, ParseIntPipe, Body, Query, DefaultValuePipe, ParseUUIDPipe, ParseBoolPipe, ParseFloatPipe, UseFilters, HttpException, Delete } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { PositiveIdPipe } from './pipes/positive-id.pipe';
import { ParseAgePipe } from './pipes/parse-age.pipe';
import { HttpExceptionFilter } from '../common/filters/http-exception.filter';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles/roles.decorator';
import { LoggingInterceptor } from '../common/interceptors/logging.interceptor';
import { UseInterceptors } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user/current-user.decorator';
import { CurrentUserType } from '../common/interfaces/current-user.interface';

// @UseInterceptors(LoggingInterceptor)
@Controller('patients')
@UseGuards(AuthGuard)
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
        @Param('id', ParseUUIDPipe) id: string,
    ) {
        console.log('5.controller execution');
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
    @Get('age/:age')
    findByAge(
        @Param('age', ParseAgePipe) age: number,
    ) {
        console.log('5. CONTROLLER EXECUTED');

        return this.patientsService.findByAge(age);
    }



    @Get('me')
    @UseGuards(AuthGuard)
    getProfile(@CurrentUser() user: { sub: number; email: string; role: string; }) {
        return user;
    }


    @Delete(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('ADMIN')
    remove(@Param(':id') id: string) {
        return this.patientsService.remove(id);
    }



}