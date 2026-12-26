import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UserEntity } from './entities/user.entity.js';
import { AddUserDto } from './DTO/addUser.dto.js';
import { UpdateUserDto } from './DTO/updateUser.dto.js';
import { UpdateProfileDto } from './DTO/updateProfile.dto.js';
import { Role } from '../auth/generics/role.enum.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
  ) {}

  async create(dto: AddUserDto): Promise<UserEntity> {
    const existingUser = await this.usersRepository.findOneBy({
      email: dto.email,
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const userCount = await this.usersRepository.count();

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = this.usersRepository.create({
      ...dto,
      password: hashedPassword,
      role: userCount === 0 ? Role.ADMIN : Role.VIEWER,
    });

    const savedUser = await this.usersRepository.save(user);

    const { password, ...result } = savedUser;
    return result as UserEntity;
  }

  async findAll(): Promise<UserEntity[]> {
    return this.usersRepository.find({
      relations: {
        team: true,
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
      },
    });
  }

  async findOne(id: number): Promise<UserEntity> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: {
        team: true,
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
async update(
  id: number,
  updateUserDto: UpdateUserDto,
): Promise<UserEntity> {
  await this.findOne(id);

  if (updateUserDto.email) {
    const existingUser = await this.usersRepository.findOneBy({
      email: updateUserDto.email,
    });

    if (existingUser && existingUser.id !== id) {
      throw new ConflictException('Email already exists');
    }
  }

  const updateData = { ...updateUserDto };

  if (updateUserDto.password) {
    updateData.password = await bcrypt.hash(
      updateUserDto.password,
      10,
    );
  }

  await this.usersRepository.update(id, updateData);

  return this.findOne(id);
}
  async updateProfile(
    id: number,
    dto: UpdateProfileDto,
  ): Promise<UserEntity> {
    await this.findOne(id);

    if (dto.email) {
      const existingUser = await this.usersRepository.findOneBy({
        email: dto.email,
      });

      if (existingUser && existingUser.id !== id) {
        throw new ConflictException('Email already exists');
      }
    }

    const updateData = { ...dto };

    if (dto.password) {
      updateData.password = await bcrypt.hash(dto.password, 10);
    }

    await this.usersRepository.update(id, updateData);

    return this.findOne(id);
  }
  async remove(id: number): Promise<void> {
  await this.findOne(id);
  await this.usersRepository.delete(id);
}
async findByEmail(email: string): Promise<UserEntity | null> {
  return await this.usersRepository.findOne({
    where: { email },
  });
}

}


