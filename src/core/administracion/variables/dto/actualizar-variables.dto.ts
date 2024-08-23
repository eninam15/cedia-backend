import { ApiProperty } from '@nestjs/swagger'
import { IsOptional } from 'class-validator'

export class ActualizarVariablesDto {
  @ApiProperty()
  @IsOptional()
  estado?: string | null

  @ApiProperty()
  @IsOptional()
  nombre?: string

  @ApiProperty()
  @IsOptional()
  nombreCorto?: string | null

  @ApiProperty()
  @IsOptional()
  posicion?: string | null

  @ApiProperty()
  @IsOptional()
  esEliminado?: boolean | null

  @ApiProperty()
  @IsOptional()
  idSubSector?: string | null

  @ApiProperty()
  @IsOptional()
  idGrafico?: string | null

  @ApiProperty()
  @IsOptional()
  idGraficoPdf?: string | null
}
