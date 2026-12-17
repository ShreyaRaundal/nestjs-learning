
import {
    Controller,
    Post,
    Get,
    Body,
    Param,
    ParseUUIDPipe,
} from '@nestjs/common';

import { DoctorsService } from './doctors.service';
import { CreateDoctorDto } from './dto/create-doctor.dto/create-doctor.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth/auth.guard';
import { RolesGuard } from '../roles/roles.guard';
import { Roles } from '../common/decorators/roles/roles.decorator';


@UseGuards(AuthGuard, RolesGuard)
@Roles('DOCTOR')
@Controller('doctors')
export class DoctorsController {
    constructor(private readonly doctorsService: DoctorsService) { }

    @Post()
    create(@Body() createDoctorDto: CreateDoctorDto) {
        return this.doctorsService.create(createDoctorDto);
    }

    @Get()
    findAll() {
        return this.doctorsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.doctorsService.findOne(id);
    }
}
