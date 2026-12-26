import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectEntity } from './entities/project.entity.js';
import { TeamEntity } from '../teams/entities/team.entity.js';
import { AddProjectDto } from './DTO/addProject.dto.js';
import { UpdateProjectDto } from './DTO/updateProject.dto.js';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly projectsRepository: Repository<ProjectEntity>,

    @InjectRepository(TeamEntity)
    private readonly teamsRepository: Repository<TeamEntity>,
  ) {}

  async create(dto: AddProjectDto): Promise<ProjectEntity> {
    const team = await this.teamsRepository.findOneBy({
      id: dto.teamId,
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const project = this.projectsRepository.create({
      name: dto.name,
      description: dto.description,
      team,
    });

    return await this.projectsRepository.save(project);
  }

  async findAll(): Promise<ProjectEntity[]> {
    return await this.projectsRepository.find({
      relations: {
        team: true,
      },
    });
  }

  async findOne(id: number): Promise<ProjectEntity> {
    const project = await this.projectsRepository.findOne({
      where: { id },
      relations: {
        team: true,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async update(
    id: number,
    dto: UpdateProjectDto,
  ): Promise<ProjectEntity> {
    const project = await this.findOne(id);

    if (dto.teamId !== undefined) {
      const team = await this.teamsRepository.findOneBy({
        id: dto.teamId,
      });

      if (!team) {
        throw new NotFoundException('Team not found');
      }

      project.team = team;
    }

    if (dto.name !== undefined) {
      project.name = dto.name;
    }

    if (dto.description !== undefined) {
      project.description = dto.description;
    }

    await this.projectsRepository.save(project);

    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const project = await this.findOne(id);
    await this.projectsRepository.remove(project);
  }
}