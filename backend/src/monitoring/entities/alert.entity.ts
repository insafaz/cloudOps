import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { AlertRuleEntity } from './alert-rule.entity.js';

@Entity('alerts')
export class AlertEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'text' })
  message!: string;

  @Column()
  severity!: string;

  @Column()
  status!: string;

  @Column({ type: 'timestamp' })
  createdAt!: Date;

  @ManyToOne(
    () => AlertRuleEntity,
    (alertRule) => alertRule.alerts,
    {
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  alertRule!: Relation<AlertRuleEntity>;
}
