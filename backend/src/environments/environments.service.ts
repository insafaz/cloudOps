import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EnvironmentEntity } from './entities/environment.entity.js';
import { ProjectEntity } from '../projects/entities/project.entity.js';
import { AddEnvironmentDto } from './DTO/addEnvironment.dto.js';
import { UpdateEnvironmentDto } from './DTO/updateEnvironment.dto.js';

@Injectable()
export class EnvironmentsService {
  constructor(
    @InjectRepository(EnvironmentEntity)
    private readonly environmentRepository: Repository<EnvironmentEntity>,

    @InjectRepository(ProjectEntity)
    private readonly projectRepository: Repository<ProjectEntity>,
  ) {}

  async create(dto: AddEnvironmentDto): Promise<EnvironmentEntity> {
    const project = await this.projectRepository.findOneBy({
      id: dto.projectId,
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const environment = this.environmentRepository.create({
      name: dto.name,
      type: dto.type,
      project,
    });

    return await this.environmentRepository.save(environment);
  }

  async findAll(): Promise<EnvironmentEntity[]> {
    return await this.environmentRepository.find({
      relations: {
        project: true,
      },
    });
  }

  async findOne(id: number): Promise<EnvironmentEntity> {
    const environment = await this.environmentRepository.findOne({
      where: { id },
      relations: {
        project: true,
      },
    });

    if (!environment) {
      throw new NotFoundException('Environment not found');
    }

    return environment;
  }

  async update(
    id: number,
    dto: UpdateEnvironmentDto,
  ): Promise<EnvironmentEntity> {
    const environment = await this.findOne(id);

    if (dto.projectId !== undefined) {
      const project = await this.projectRepository.findOneBy({
        id: dto.projectId,
      });

      if (!project) {
        throw new NotFoundException('Project not found');
      }

      environment.project = project;
    }

    if (dto.name !== undefined) {
      environment.name = dto.name;
    }

    if (dto.type !== undefined) {
      environment.type = dto.type;
    }

    return await this.environmentRepository.save(environment);
  }

  async remove(id: number): Promise<void> {
    const environment = await this.findOne(id);
    await this.environmentRepository.remove(environment);
  }
}