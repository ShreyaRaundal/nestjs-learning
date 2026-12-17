
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePatientDto } from './dto/create-patient.dto';

@Injectable()
export class PatientsService {
  constructor(private readonly prisma: PrismaService) { }

  // CREATE PATIENT
  async create(createPatientDto: CreatePatientDto) {
    return this.prisma.patient.create({
      data: {
        firstName: createPatientDto.firstName,
        lastName: createPatientDto.lastName,
        email: createPatientDto.email,
        age: createPatientDto.age,
        gender: createPatientDto.gender,
        city: createPatientDto.city,
      },
    });
  }

  // GET ALL PATIENTS
  async findAll() {
    return this.prisma.patient.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // GET PATIENT BY ID
  async findOne(id: string) {
    console.log('6. SERVICE EXECUTED');

    const patientId = Number(id);

    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
    });

    if (!patient) {
      throw new NotFoundException(
        `Patient with ID ${id} not found`,
      );
    }

    return patient;
  }

  // GET PATIENTS BY AGE
  async findByAge(age: number) {
    console.log('6. SERVICE EXECUTED');
    console.log('Method: findByAge');
    console.log('Searching patients with age:', age);

    const patients = await this.prisma.patient.findMany({
      where: { age },
    });

    console.log('Patients found:', patients.length);

    return patients;
  }

  // DELETE PATIENT
  async remove(id: string) {
    const patientId = Number(id);

    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
    });

    if (!patient) {
      throw new NotFoundException(
        `Patient with ID ${id} not found`,
      );
    }

    return this.prisma.patient.delete({
      where: { id: patientId },
    });
  }
}
