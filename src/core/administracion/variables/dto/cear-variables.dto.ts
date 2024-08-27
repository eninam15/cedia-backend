import { ApiProperty } from '@nestjs/swagger'
import { IsString } from '@/common/validation'
import { IsBoolean, IsOptional } from 'class-validator'

export class CrearVariablesDto {
  @ApiProperty({ example: 'Recursos 2022' })
  @IsOptional()
  @IsString()
  nombre: string

  @ApiProperty({ example: 'R2022' })
  @IsOptional()
  @IsString()
  nombreCorto: string

  @ApiProperty({ example: '1' })
  @IsOptional()
  @IsString()
  posicion: string

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  esEliminado?: boolean

  @ApiProperty({ example: '2' })
  @IsString()
  idSubSector: string

  @ApiProperty({ example: '1' })
  @IsString()
  idGrafico: string

  @ApiProperty({ example: '1' })
  @IsOptional()
  @IsString()
  idGraficoPdf: string

  estado?: string
}
