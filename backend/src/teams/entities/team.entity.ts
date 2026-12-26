import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { UserEntity } from '../../users/entities/user.entity.js';
import { ProjectEntity } from '../../projects/entities/project.entity.js';

@Entity('teams')
export class TeamEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @OneToMany(() => UserEntity, (user) => user.team)
  users!: UserEntity[];

  @OneToMany(() => ProjectEntity, (project) => project.team)
  projects!: ProjectEntity[];
}