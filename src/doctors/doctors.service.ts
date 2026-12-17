import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto/create-doctor.dto';

@Injectable()
export class DoctorsService {
    constructor(private readonly prisma: PrismaService) { }

    // Create doctor
    async create(createDoctorDto: CreateDoctorDto) {
        return this.prisma.doctor.create({
            data: createDoctorDto,
        });
    }

    // Get all doctors
    async findAll() {
        return this.prisma.doctor.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    // Get doctor by ID
    async findOne(id: string) {
        const doctor = await this.prisma.doctor.findUnique({
            where: { id: Number(id) },
        });

        if (!doctor) {
            throw new NotFoundException(`Doctor with ID ${id} not found`);
        }

        return doctor;
    }
}