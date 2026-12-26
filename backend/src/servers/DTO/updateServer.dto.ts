import {
  IsInt,
  IsIP,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class UpdateServerDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  provider?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  region?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  cpu?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  ram?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  storage?: number;

  @IsOptional()
  @IsIP()
  ip?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  status?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  projectId?: number;
}