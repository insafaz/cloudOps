import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ServersController } from './servers.controller.js';
import { ServersService } from './servers.service.js';
import { ServerEntity } from './entities/server.entity.js';
import { ProjectEntity } from '../projects/entities/project.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ServerEntity,
      ProjectEntity,
    ]),
  ],
  controllers: [ServersController],
  providers: [ServersService],
})
export class ServersModule {}