
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EnvironmentsController } from './environments.controller.js';
import { EnvironmentsService } from './environments.service.js';

import { EnvironmentEntity } from './entities/environment.entity.js';
import { ProjectEntity } from '../projects/entities/project.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      EnvironmentEntity,
      ProjectEntity,
    ]),
  ],
  controllers: [EnvironmentsController],
  providers: [EnvironmentsService],
})
export class EnvironmentsModule {}
