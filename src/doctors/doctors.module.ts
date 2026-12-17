
import { Module } from '@nestjs/common';

import { DoctorsController } from './doctors.controller';
import { DoctorsService } from './doctors.service';

import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

import { AuthGuard } from '../common/guards/auth/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@Module({
    imports: [PrismaModule, AuthModule],
    controllers: [DoctorsController],
    providers: [DoctorsService, AuthGuard, RolesGuard],
})
export class DoctorsModule { }
