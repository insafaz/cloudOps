import {
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
  IsIP,
} from 'class-validator';

export class AddServerDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  provider!: string;

  @IsString()
  @IsNotEmpty()
  region!: string;

  @IsInt()
  @Min(1)
  cpu!: number;

  @IsInt()
  @Min(1)
  ram!: number;

  @IsInt()
  @Min(1)
  storage!: number;

  @IsIP()
  ip!: string;

  @IsString()
  @IsNotEmpty()
  status!: string;

  @IsInt()
  @Min(1)
  projectId!: number;
}