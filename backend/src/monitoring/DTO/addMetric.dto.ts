
import {
  IsBoolean,
  IsInt,
  IsNumber,
  Min,
  Max,
} from 'class-validator';

export class AddMetricDto {
  @IsNumber()
  @Min(0)
  @Max(100)
  cpuUsage!: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  ramUsage!: number;

  @IsBoolean()
  isUp!: boolean;

  @IsInt()
  @Min(1)
  serverId!: number;
}
