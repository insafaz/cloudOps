
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AlertEntity } from './entities/alert.entity.js';

@Injectable()
export class AlertsService {
  constructor(
    @InjectRepository(AlertEntity)
    private readonly alertsRepository: Repository<AlertEntity>,
  ) {}

  async findAll() {
    return this.alertsRepository.find({
      relations: {
        alertRule: {
          server: true,
        },
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: number) {
    const alert = await this.alertsRepository.findOne({
      where: { id },
      relations: {
        alertRule: {
          server: true,
        },
      },
    });

    if (!alert) {
      throw new NotFoundException('Alert not found');
    }

    return alert;
  }

  async updateStatus(id: number, status: string) {
    const alert = await this.findOne(id);

    if (!['ACKNOWLEDGED', 'RESOLVED'].includes(status)) {
      throw new BadRequestException('Invalid alert status');
    }

    alert.status = status;

    await this.alertsRepository.save(alert);

    return this.findOne(id);
  }
}
