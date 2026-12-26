
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MetricEntity } from './entities/metric.entity.js';
import { AlertRuleEntity } from './entities/alert-rule.entity.js';
import { AlertEntity } from './entities/alert.entity.js';
import { ServerEntity } from '../servers/entities/server.entity.js';

import { MonitoringService } from './monitoring.service.js';
import { MonitoringController } from './monitoring.controller.js';

import { AlertRulesService } from './alert-rules.service.js';
import { AlertRulesController } from './alert-rules.controller.js';

import { AlertsService } from './alerts.service.js';
import { AlertsController } from './alerts.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MetricEntity,
      AlertRuleEntity,
      AlertEntity,
      ServerEntity,
    ]),
  ],
  controllers: [
    MonitoringController,
    AlertRulesController,
    AlertsController,
  ],
  providers: [
    MonitoringService,
    AlertRulesService,
    AlertsService,
  ],
  exports: [
    MonitoringService,
    AlertRulesService,
    AlertsService,
  ],
})
export class MonitoringModule {}
