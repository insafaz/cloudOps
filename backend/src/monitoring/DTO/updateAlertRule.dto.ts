import {
  IsString,
  IsNumber,
  IsInt,
  IsIn,
  IsOptional,
  Min,
  Max,
} from 'class-validator';

export class UpdateAlertRuleDto {
  @IsOptional()
  @IsString()
  @IsIn(['CPU', 'RAM'])
  metricType?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  threshold?: number;

  @IsOptional()
  @IsString()
  @IsIn(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
  severity?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  serverId?: number;
}
