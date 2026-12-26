import {
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
} from 'class-validator';

export class AddApplicationDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  version!: string;

  @IsString()
  @IsNotEmpty()
  status!: string;

  @IsInt()
  @Min(1)
  environmentId!: number;

  @IsInt()
  @Min(1)
  serverId!: number;
}