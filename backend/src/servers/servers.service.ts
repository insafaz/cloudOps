import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ServerEntity } from './entities/server.entity.js';
import { ProjectEntity } from '../projects/entities/project.entity.js';
import { AddServerDto } from './DTO/addServer.dto.js';
import { UpdateServerDto } from './DTO/updateServer.dto.js';

@Injectable()
export class ServersService {
  constructor(
    @InjectRepository(ServerEntity)
    private readonly serverRepository: Repository<ServerEntity>,

    @InjectRepository(ProjectEntity)
    private readonly projectRepository: Repository<ProjectEntity>,
  ) {}

  async create(dto: AddServerDto): Promise<ServerEntity> {
    const project = await this.projectRepository.findOneBy({
      id: dto.projectId,
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const server = this.serverRepository.create({
      name: dto.name,
      provider: dto.provider,
      region: dto.region,
      cpu: dto.cpu,
      ram: dto.ram,
      storage: dto.storage,
      ip: dto.ip,
      status: dto.status,
      project,
    });

    return await this.serverRepository.save(server);
  }

  async findAll(): Promise<ServerEntity[]> {
    return await this.serverRepository.find({
      relations: {
        project: true,
      },
    });
  }

  async findOne(id: number): Promise<ServerEntity> {
    const server = await this.serverRepository.findOne({
      where: { id },
      relations: {
        project: true,
      },
    });

    if (!server) {
      throw new NotFoundException('Server not found');
    }

    return server;
  }

  async update(
    id: number,
    dto: UpdateServerDto,
  ): Promise<ServerEntity> {
    const server = await this.findOne(id);

    if (dto.projectId !== undefined) {
      const project = await this.projectRepository.findOneBy({
        id: dto.projectId,
      });

      if (!project) {
        throw new NotFoundException('Project not found');
      }

      server.project = project;
    }

    if (dto.name !== undefined) server.name = dto.name;
    if (dto.provider !== undefined) server.provider = dto.provider;
    if (dto.region !== undefined) server.region = dto.region;
    if (dto.cpu !== undefined) server.cpu = dto.cpu;
    if (dto.ram !== undefined) server.ram = dto.ram;
    if (dto.storage !== undefined) server.storage = dto.storage;
    if (dto.ip !== undefined) server.ip = dto.ip;
    if (dto.status !== undefined) server.status = dto.status;

    return await this.serverRepository.save(server);
  }

  async remove(id: number): Promise<void> {
    const server = await this.findOne(id);
    await this.serverRepository.remove(server);
  }
}