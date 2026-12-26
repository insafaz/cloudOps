
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { TeamEntity } from '../../teams/entities/team.entity.js';
import { Role } from '../../auth/generics/role.enum.js';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column()
  fullName!: string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.VIEWER,
  })
  role!: Role;

  @ManyToOne(() => TeamEntity, { nullable: true })
  team!: TeamEntity | null;
}
