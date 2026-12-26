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

import { ServersService } from './servers.service.js';
import { AddServerDto } from './DTO/addServer.dto.js';
import { UpdateServerDto } from './DTO/updateServer.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../auth/generics/role.enum.js';

@Controller('servers')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.DEVOPS)
export class ServersController {
  constructor(
    private readonly serversService: ServersService,
  ) {}

  @Post()
  create(@Body() dto: AddServerDto) {
    return this.serversService.create(dto);
  }

  @Get()
  findAll() {
    return this.serversService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.serversService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateServerDto,
  ) {
    return this.serversService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.serversService.remove(id);
  }
}