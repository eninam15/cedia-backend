import { ApiProperty } from '@nestjs/swagger'
import {
  IsString,
} from '@/common/validation'
import { IsOptional } from 'class-validator'

export class CrearVariablesDto {
  @ApiProperty({ example: 'Recursos 2022' })
  @IsOptional()
  @IsString()
  nombre?: string

  @ApiProperty({ example: 'R2022' })
  @IsOptional()
  @IsString()
  nombreCorto?: string

  @ApiProperty({ example: '1' })
  @IsOptional()
  @IsString()
  posicion?: string

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsString()
  esEliminado?: boolean

  @ApiProperty({ example: '2' })
  @IsOptional()
  @IsString()
  idSubSector?: string

  @ApiProperty({ example: '1' })
  @IsOptional()
  @IsString()
  idGrafico?: string

  estado?: string
}
