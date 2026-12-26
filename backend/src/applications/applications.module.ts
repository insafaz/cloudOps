import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ApplicationsController } from './applications.controller.js';
import { ApplicationsService } from './applications.service.js';

import { ApplicationEntity } from './entities/application.entity.js';
import { EnvironmentEntity } from '../environments/entities/environment.entity.js';
import { ServerEntity } from '../servers/entities/server.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ApplicationEntity,
      EnvironmentEntity,
      ServerEntity,
    ]),
  ],
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
})
export class ApplicationsModule {}