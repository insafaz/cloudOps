import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { ProjectEntity } from '../../projects/entities/project.entity.js';
import { ApplicationEntity } from '../../applications/entities/application.entity.js';

@Entity('environments')
export class EnvironmentEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  type!: string;

  @ManyToOne(
    () => ProjectEntity,
    (project) => project.environments,
    {
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  project!: Relation<ProjectEntity>;

  @OneToMany(
    () => ApplicationEntity,
    (application) => application.environment,
  )
  applications!: Relation<ApplicationEntity[]>;
}