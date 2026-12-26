import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator.js';
import { Role } from '../generics/role.enum.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user as { id: number; role: Role } | undefined;

    if (!user) {
      return false;
    }

    const userRoles: Record<Role, Role[]> = {
      [Role.ADMIN]: [Role.ADMIN, Role.DEVOPS, Role.VIEWER],
      [Role.DEVOPS]: [Role.DEVOPS, Role.VIEWER],
      [Role.VIEWER]: [Role.VIEWER],
    };

    return userRoles[user.role]?.some((role) =>
      requiredRoles.includes(role),
    ) ?? false;
  }
}