import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';
import { ProjectEntity } from './entities/project.entity.js';
import { TeamEntity } from '../teams/entities/team.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectEntity, TeamEntity])],
  controllers: [ProjectsController],
  providers: [ProjectsService],
})
export class ProjectsModule {}