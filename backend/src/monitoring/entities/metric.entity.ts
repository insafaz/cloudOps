
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { ServerEntity } from '../../servers/entities/server.entity.js';

@Entity('metrics')
export class MetricEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('float')
  cpuUsage!: number;

  @Column('float')
  ramUsage!: number;

  @Column()
  isUp!: boolean;

  @Column({ type: 'timestamp' })
  timestamp!: Date;

  @ManyToOne(
    () => ServerEntity,
    (server) => server.metrics,
    {
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  server!: Relation<ServerEntity>;
}
