import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { EnvironmentEntity } from '../../environments/entities/environment.entity.js';
import { ServerEntity } from '../../servers/entities/server.entity.js';

@Entity('applications')
export class ApplicationEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  version!: string;

  @Column()
  status!: string;

  @ManyToOne(
    () => EnvironmentEntity,
    { nullable: false },
  )
  environment!: Relation<EnvironmentEntity>;

  @ManyToOne(
    () => ServerEntity,
    { nullable: false },
  )
  server!: Relation<ServerEntity>;
}