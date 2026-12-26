
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import { MetricEntity } from './entities/metric.entity.js';
import { ServerEntity } from '../servers/entities/server.entity.js';
import { AlertRuleEntity } from './entities/alert-rule.entity.js';
import { AlertEntity } from './entities/alert.entity.js';

@Injectable()
export class MonitoringService {
  constructor(
    @InjectRepository(MetricEntity)
    private readonly metricsRepository: Repository<MetricEntity>,

    @InjectRepository(ServerEntity)
    private readonly serversRepository: Repository<ServerEntity>,

    @InjectRepository(AlertRuleEntity)
    private readonly alertRulesRepository: Repository<AlertRuleEntity>,

    @InjectRepository(AlertEntity)
    private readonly alertsRepository: Repository<AlertEntity>,
  ) {}

  async create(
    serverId: number,
    cpuUsage: number,
    ramUsage: number,
    isUp: boolean,
  ) {
    const server = await this.serversRepository.findOne({
      where: { id: serverId },
    });

    if (!server) {
      throw new NotFoundException('Server not found');
    }

    const metric = this.metricsRepository.create({
      cpuUsage,
      ramUsage,
      isUp,
      timestamp: new Date(),
      server,
    });

    const savedMetric = await this.metricsRepository.save(metric);

    const alertRules = await this.alertRulesRepository.find({
      where: {
        server: { id: serverId },
      },
    });

    for (const rule of alertRules) {
      let currentValue: number;

      if (rule.metricType === 'CPU') {
        currentValue = cpuUsage;
      } else if (rule.metricType === 'RAM') {
        currentValue = ramUsage;
      } else {
        continue;
      }

      if (currentValue <= rule.threshold) {
        continue;
      }

      const existingAlert = await this.alertsRepository.findOne({
        where: {
          alertRule: { id: rule.id },
          status: In(['OPEN', 'ACKNOWLEDGED']),
        },
      });

      if (existingAlert) {
        continue;
      }

      const alert = this.alertsRepository.create({
        message: `${rule.metricType} usage is ${currentValue}% on server ${server.name}. Threshold: ${rule.threshold}%.`,
        severity: rule.severity,
        status: 'OPEN',
        createdAt: new Date(),
        alertRule: rule,
      });

      await this.alertsRepository.save(alert);
    }

    return savedMetric;
  }

  async findAll() {
    return this.metricsRepository.find({
      relations: { server: true },
    });
  }

  async findOne(id: number) {
    const metric = await this.metricsRepository.findOne({
      where: { id },
      relations: { server: true },
    });

    if (!metric) {
      throw new NotFoundException('Metric not found');
    }

    return metric;
  }

  async findByServer(serverId: number) {
    const server = await this.serversRepository.findOne({
      where: { id: serverId },
    });

    if (!server) {
      throw new NotFoundException('Server not found');
    }

    return this.metricsRepository.find({
      where: {
        server: { id: serverId },
      },
      relations: { server: true },
    });
  }
}

