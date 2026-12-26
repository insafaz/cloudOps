import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  ParseIntPipe,
  Body,
  UseGuards,
} from '@nestjs/common';

import { AlertRulesService } from './alert-rules.service.js';
import { AddAlertRuleDto } from './DTO/addAlertRule.dto.js';
import { UpdateAlertRuleDto } from './DTO/updateAlertRule.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../auth/generics/role.enum.js';

@Controller('monitoring/alert-rules')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AlertRulesController {
  constructor(
    private readonly alertRulesService: AlertRulesService,
  ) {}

  @Post()
  @Roles(Role.DEVOPS)
  create(@Body() dto: AddAlertRuleDto) {
    return this.alertRulesService.create(dto);
  }

  @Get()
  @Roles(Role.VIEWER)
  findAll() {
    return this.alertRulesService.findAll();
  }

  @Get(':id')
  @Roles(Role.VIEWER)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.alertRulesService.findOne(id);
  }

  @Put(':id')
  @Roles(Role.DEVOPS)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAlertRuleDto,
  ) {
    return this.alertRulesService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.DEVOPS)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.alertRulesService.remove(id);
  }
}
