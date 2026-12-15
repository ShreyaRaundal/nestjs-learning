import { Controller, Get, Param, Query, Post, Body, Headers, Res, Req, HttpCode, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';
import { PatientsService } from './patients.service';
import type {
    Request as ExpressRequest,
    Response as ExpressResponse
} from 'express';
@Controller('patients')
export class PatientsController {

    constructor(
        private readonly patientsService: PatientsService
    ) { }

    @Get()
    getAllPatients() {
        // console.log(this.patientsService.getAllPatients());
        return this.patientsService.getAllPatients();

    }

    @Get(':id')
    getPatientById(@Param('id') id: string) {
        return this.patientsService.getPatientById(Number(id));
    }

    @Get()
    getPatients(@Query('city') city: string) {
        return this.patientsService.getPatientsByCity(city);
    }

    @Get('filter')
    getPatientsByCity(@Query('city') city: string) {
        return this.patientsService.getPatientsByCity(city);
    }

    @Get('search')
    searchPatients(@Query('name') name: string) {
        return this.patientsService.searchPatients(name);
    }

    @Get('pagination')
    getPatientsWithPagination(
        @Query('page') page: string,
        @Query('limit') limit: string
    ) {
        return this.patientsService.getPatientsWithPagination(
            Number(page) || 1,
            Number(limit) || 10
        );
    }

    @Post()
    createPatient(@Body() body: any) {
        return this.patientsService.createPatient(body);
    }

    @Get('headers')
    getPatientHeaders(
        @Headers('authorization') authorization: string,
        @Headers('user-agent') userAgent: string,
        @Headers('content-type') contentType: string
    ) {

        return this.patientsService.getPatientHeaders(
            authorization,
            userAgent,
            contentType
        );

    }
    @Get('request-info')
    getRequestInfo(@Req() request: ExpressRequest) {

        return this.patientsService.getRequestInfo({
            method: request.method,
            url: request.originalUrl,
            path: request.path,
            ip: request.ip,
            userAgent: request.get('user-agent'),
            authorizationPresent: Boolean(
                request.get('authorization')
            ),
            query: request.query,
            params: request.params
        });

    }
    @Get('custom-response')
    getCustomResponse(@Res() res: Response) {

        const result = this.patientsService.getCustomResponse();

        return res
            .status(200)
            .setHeader('X-App-Name', 'Patient Management')
            .json(result);

    }
    @Post('create-custom')
    @HttpCode(HttpStatus.OK)
    createPatientCustom(@Body() body: any) {
        return this.patientsService.createPatientCustom(body);
    }






}