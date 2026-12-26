
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TeamEntity } from './entities/team.entity.js';
import { AddTeamDto } from './DTO/addTeam.dto.js';
import { UpdateTeamDto } from './DTO/updateTeam.dto.js';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(TeamEntity)
    private readonly teamRepository: Repository<TeamEntity>,
  ) {}

  async create(dto: AddTeamDto): Promise<TeamEntity> {
    const team = this.teamRepository.create(dto);
    return await this.teamRepository.save(team);
  }

  async findAll(): Promise<TeamEntity[]> {
    return await this.teamRepository.find();
  }

  async findOne(id: number): Promise<TeamEntity> {
    const team = await this.teamRepository.findOneBy({ id });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    return team;
  }

  async update(id: number, dto: UpdateTeamDto): Promise<TeamEntity> {
    const team = await this.findOne(id);

    team.name = dto.name;

    return await this.teamRepository.save(team);
  }

  async remove(id: number): Promise<void> {
    const team = await this.findOne(id);
    await this.teamRepository.remove(team);
  }
}




