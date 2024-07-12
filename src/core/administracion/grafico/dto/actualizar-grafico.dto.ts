import { ApiProperty } from '@nestjs/swagger'
import { IsOptional } from 'class-validator'

export class ActualizarGraficoDto {
  @ApiProperty()
  @IsOptional()
  estado?: string | null


  @ApiProperty()
  @IsOptional()
  titulo?: string | null

  @ApiProperty()
  @IsOptional()
  colorFondoTitulo?: string | null

  @ApiProperty()
  @IsOptional()
  ancho?: string | null

  @ApiProperty()
  @IsOptional()
  esEliminado?: boolean | null

  @ApiProperty()
  @IsOptional()
  idTipoGrafico?: string | null


}
