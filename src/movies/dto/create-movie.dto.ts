import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsUUID,
  IsOptional,
  IsArray,
  IsInt,
} from 'class-validator';

export class CreateMovieDto {
  @ApiProperty({
    description: 'O título do filme.',
    example: 'Matrix',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'O nome do diretor do filme.',
    example: 'Lana Wachowski',
  })
  @IsString()
  @IsNotEmpty()
  director: string;

  @ApiProperty({
    description:
      'Um array contendo os IDs das tags a serem associadas ao filme.',
    required: false,
    example: [1, 2],
  })
  @IsArray()
  @IsInt({ each: true, message: 'Cada ID de tag deve ser um número inteiro.' })
  @IsOptional()
  tagIds?: number[];
}
