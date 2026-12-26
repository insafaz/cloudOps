import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { ServerEntity } from '../../servers/entities/server.entity.js';
import { AlertEntity } from './alert.entity.js';

@Entity('alert_rules')
export class AlertRuleEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  metricType!: string;

  @Column('float')
  threshold!: number;

  @Column()
  severity!: string;

  @ManyToOne(
    () => ServerEntity,
    (server) => server.alertRules,
    {
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  server!: Relation<ServerEntity>;

  @OneToMany(
    () => AlertEntity,
    (alert) => alert.alertRule,
  )
  alerts!: Relation<AlertEntity[]>;
}
