import {
  IsString,
  IsNumber,
  IsInt,
  IsIn,
  Min,
  Max,
} from 'class-validator';

export class AddAlertRuleDto {
  @IsString()
  @IsIn(['CPU', 'RAM'])
  metricType!: string;

  @IsNumber()
  @Min(0)
  @Max(100)
  threshold!: number;

  @IsString()
  @IsIn(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
  severity!: string;

  @IsInt()
  @Min(1)
  serverId!: number;
}
