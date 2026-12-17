
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async create(data: {
        name: string;
        email: string;
        password: string;
        role?: 'ADMIN' | 'DOCTOR' | 'PATIENT';
    }) {
        return this.prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: data.password,
                role: data.role ?? 'PATIENT',
            },
        });
    }
}
