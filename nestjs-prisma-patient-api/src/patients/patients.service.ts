
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePatientDto } from './dto/create-patient.dto';

@Injectable()
export class PatientsService {
  constructor(private readonly prisma: PrismaService) { }


  async create(createPatientDto: CreatePatientDto) {
    return this.prisma.patient.create({
      data: createPatientDto,
    });
  }

  async findAll() {
    return this.prisma.patient.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }


  // async findOne(id: number) {
  //   const patient = await this.prisma.patient.findUnique({
  //     where: { id },
  //   });

  //   if (!patient) {
  //     throw new NotFoundException(
  //       `Patient with ID ${id} not found`,
  //     );
  //   }

  //   return patient;
  // }

  // async findOne(id: number) {
  //   const patient = await this.prisma.patient.findUnique({
  //     where: { id },
  //   });

  //   if (!patient) {
  //     throw new NotFoundException('Patient not found');
  //   }

  //   return patient;
  // }

  async findPatientByAge(age: number) {
    return this.prisma.patient.findMany({
      where: {
        age: age,
      },
    });
  }

  async findOne(id: number) {
    const patient = await this.prisma.patient.findUnique({
      where: {
        id: id,
      },
    });

    if (!patient) {
      throw new NotFoundException(
        `Patient with ID${id} not found`,
      );
    }
    return patient;
  }

}
