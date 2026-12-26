import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { ProjectEntity } from '../../projects/entities/project.entity.js';
import { MetricEntity } from '../../monitoring/entities/metric.entity.js';
import { AlertRuleEntity } from '../../monitoring/entities/alert-rule.entity.js';
import { ApplicationEntity } from '../../applications/entities/application.entity.js';

@Entity('servers')
export class ServerEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  provider!: string;

  @Column()
  region!: string;

  @Column()
  cpu!: number;

  @Column()
  ram!: number;

  @Column()
  storage!: number;

  @Column()
  ip!: string;

  @Column()
  status!: string;

  @ManyToOne(() => ProjectEntity, {
    nullable: false,
  })
  project!: Relation<ProjectEntity>;

  @OneToMany(
    () => MetricEntity,
    (metric) => metric.server,
  )
  metrics!: Relation<MetricEntity[]>;

  @OneToMany(
    () => AlertRuleEntity,
    (alertRule) => alertRule.server,
  )
  alertRules!: Relation<AlertRuleEntity[]>;

  @OneToMany(
    () => ApplicationEntity,
    (application) => application.server,
  )
  applications!: Relation<ApplicationEntity[]>;
}