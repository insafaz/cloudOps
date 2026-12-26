import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { TeamEntity } from '../../teams/entities/team.entity.js';
import { EnvironmentEntity } from '../../environments/entities/environment.entity.js';
import { ServerEntity } from '../../servers/entities/server.entity.js';

@Entity('projects')
export class ProjectEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: 'text' })
  description!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => TeamEntity, (team) => team.projects, {
    nullable: false,
  })
  team!: Relation<TeamEntity>;

  @OneToMany(
    () => EnvironmentEntity,
    (environment) => environment.project,
  )
  environments!: Relation<EnvironmentEntity[]>;

  @OneToMany(
    () => ServerEntity,
    (server) => server.project,
  )
  servers!: Relation<ServerEntity[]>;
}