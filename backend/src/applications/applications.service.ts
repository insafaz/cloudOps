import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ApplicationEntity } from './entities/application.entity.js';
import { EnvironmentEntity } from '../environments/entities/environment.entity.js';
import { ServerEntity } from '../servers/entities/server.entity.js';

import { AddApplicationDto } from './DTO/addApplication.dto.js';
import { UpdateApplicationDto } from './DTO/updateApplication.dto.js';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(ApplicationEntity)
    private readonly applicationRepository: Repository<ApplicationEntity>,

    @InjectRepository(EnvironmentEntity)
    private readonly environmentRepository: Repository<EnvironmentEntity>,

    @InjectRepository(ServerEntity)
    private readonly serverRepository: Repository<ServerEntity>,
  ) {}

  async create(dto: AddApplicationDto): Promise<ApplicationEntity> {
    const environment = await this.environmentRepository.findOneBy({
      id: dto.environmentId,
    });

    if (!environment) {
      throw new NotFoundException('Environment not found');
    }

    const server = await this.serverRepository.findOneBy({
      id: dto.serverId,
    });

    if (!server) {
      throw new NotFoundException('Server not found');
    }

    const application = this.applicationRepository.create({
      name: dto.name,
      version: dto.version,
      status: dto.status,
      environment,
      server,
    });

    return await this.applicationRepository.save(application);
  }

  async findAll(): Promise<ApplicationEntity[]> {
    return await this.applicationRepository.find({
      relations: {
        environment: true,
        server: true,
      },
    });
  }

  async findOne(id: number): Promise<ApplicationEntity> {
    const application = await this.applicationRepository.findOne({
      where: { id },
      relations: {
        environment: true,
        server: true,
      },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    return application;
  }

  async update(
    id: number,
    dto: UpdateApplicationDto,
  ): Promise<ApplicationEntity> {
    const application = await this.findOne(id);

    if (dto.environmentId !== undefined) {
      const environment = await this.environmentRepository.findOneBy({
        id: dto.environmentId,
      });

      if (!environment) {
        throw new NotFoundException('Environment not found');
      }

      application.environment = environment;
    }

    if (dto.serverId !== undefined) {
      const server = await this.serverRepository.findOneBy({
        id: dto.serverId,
      });

      if (!server) {
        throw new NotFoundException('Server not found');
      }

      application.server = server;
    }

    if (dto.name !== undefined) application.name = dto.name;
    if (dto.version !== undefined) application.version = dto.version;
    if (dto.status !== undefined) application.status = dto.status;

    return await this.applicationRepository.save(application);
  }

  async remove(id: number): Promise<void> {
    const application = await this.findOne(id);
    await this.applicationRepository.remove(application);
  }
}