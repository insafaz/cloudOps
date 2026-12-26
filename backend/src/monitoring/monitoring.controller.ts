
import {
  Controller,
  Get,
  Post,
  Param,
  ParseIntPipe,
  Body,
  UseGuards,
} from '@nestjs/common';

import { MonitoringService } from './monitoring.service.js';
import { AddMetricDto } from './DTO/addMetric.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../auth/generics/role.enum.js';

@Controller('monitoring')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MonitoringController {
  constructor(
    private readonly monitoringService: MonitoringService,
  ) {}

  @Post('metrics')
  @Roles(Role.DEVOPS)
  create(@Body() dto: AddMetricDto) {
    return this.monitoringService.create(
      dto.serverId,
      dto.cpuUsage,
      dto.ramUsage,
      dto.isUp,
    );
  }

  @Get('metrics')
  @Roles(Role.VIEWER)
  findAll() {
    return this.monitoringService.findAll();
  }

  @Get('metrics/:id')
  @Roles(Role.VIEWER)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.monitoringService.findOne(id);
  }

  @Get('servers/:serverId/metrics')
  @Roles(Role.VIEWER)
  findByServer(
    @Param('serverId', ParseIntPipe) serverId: number,
  ) {
    return this.monitoringService.findByServer(serverId);
  }
}
