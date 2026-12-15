
import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PatientsService {
    constructor(
        private readonly prisma: PrismaService,
    ) { }

    // CREATE PATIENT
    async create(data: {
        firstName: string;
        lastName: string;
        email: string;
        age: number;
        gender: string;
        city: string;
    }) {
        console.log('Received Data:', data);

        return this.prisma.patient.create({
            data: data,
        });
    }

    // GET ALL PATIENTS
    async findAll() {
        return this.prisma.patient.findMany();
    }

    // GET PATIENT BY ID
    async findOne(id: number) {
        const patient = await this.prisma.patient.findUnique({
            where: { id },
        });

        if (!patient) {
            throw new NotFoundException(
                `Patient with ID ${id} not found`,
            );
        }

        return patient;
    }

    // DELETE PATIENT
    async remove(id: number) {
        await this.findOne(id);

        return this.prisma.patient.delete({
            where: { id },
        });
    }
}
