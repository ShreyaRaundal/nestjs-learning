
import {
  Module,
  MiddlewareConsumer,
  NestModule,
  RequestMethod,
} from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { PatientsModule } from './patients/patients.module.js';
import { DoctorsModule } from './doctors/doctors.module.js';

import { LoggerMiddleware } from './common/middleware/logger.middleware.js';
import { ApiKeyMiddleware } from './common/middleware/api-key.middleware.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    PatientsModule,
    DoctorsModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware, ApiKeyMiddleware)
      .forRoutes(
        { path: 'patients', method: RequestMethod.ALL },
        { path: 'patients/*path', method: RequestMethod.ALL },
        { path: 'doctors', method: RequestMethod.ALL },
        { path: 'doctors/*path', method: RequestMethod.ALL },
      );
  }
}
