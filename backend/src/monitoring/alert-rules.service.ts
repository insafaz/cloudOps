import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AlertRuleEntity } from './entities/alert-rule.entity.js';
import { ServerEntity } from '../servers/entities/server.entity.js';

import { AddAlertRuleDto } from './DTO/addAlertRule.dto.js';
import { UpdateAlertRuleDto } from './DTO/updateAlertRule.dto.js';

@Injectable()
export class AlertRulesService {
  constructor(
    @InjectRepository(AlertRuleEntity)
    private readonly alertRulesRepository: Repository<AlertRuleEntity>,

    @InjectRepository(ServerEntity)
    private readonly serversRepository: Repository<ServerEntity>,
  ) {}

  async create(dto: AddAlertRuleDto) {
    const server = await this.serversRepository.findOne({
      where: { id: dto.serverId },
    });

    if (!server) {
      throw new NotFoundException('Server not found');
    }

    const alertRule = this.alertRulesRepository.create({
      metricType: dto.metricType,
      threshold: dto.threshold,
      severity: dto.severity,
      server,
    });

    return this.alertRulesRepository.save(alertRule);
  }

  async findAll() {
    return this.alertRulesRepository.find({
      relations: {
        server: true,
      },
    });
  }

  async findOne(id: number) {
    const alertRule = await this.alertRulesRepository.findOne({
      where: { id },
      relations: {
        server: true,
      },
    });

    if (!alertRule) {
      throw new NotFoundException('Alert rule not found');
    }

    return alertRule;
  }

  async update(id: number, dto: UpdateAlertRuleDto) {
    const alertRule = await this.findOne(id);

    if (dto.serverId !== undefined) {
      const server = await this.serversRepository.findOne({
        where: { id: dto.serverId },
      });

      if (!server) {
        throw new NotFoundException('Server not found');
      }

      alertRule.server = server;
    }

    if (dto.metricType !== undefined) {
      alertRule.metricType = dto.metricType;
    }

    if (dto.threshold !== undefined) {
      alertRule.threshold = dto.threshold;
    }

    if (dto.severity !== undefined) {
      alertRule.severity = dto.severity;
    }

    await this.alertRulesRepository.save(alertRule);

    return this.findOne(id);
  }

  async remove(id: number) {
    const alertRule = await this.findOne(id);

    await this.alertRulesRepository.remove(alertRule);
  }
}
