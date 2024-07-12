import { ApiProperty } from '@nestjs/swagger'
import { IsOptional } from 'class-validator'

export class ActualizarEntidadDto {
  @ApiProperty()
  @IsOptional()
  estado?: string | null

  @ApiProperty()
  @IsOptional()
  codigoEntidad?: string

  @ApiProperty()
  @IsOptional()
  codigoDepartamento?: string | null

  @ApiProperty()
  @IsOptional()
  nombre?: string | null

  @ApiProperty()
  @IsOptional()
  coordenadasGeograficas?: [] | null

  @ApiProperty()
  @IsOptional()
  nombreGam?: string | null

  @ApiProperty()
  @IsOptional()
  esEliminado?: boolean | null

  @ApiProperty()
  @IsOptional()
  idCategoria?: string | null

  @ApiProperty()
  @IsOptional()
  idNivelGobierno?: string | null

}
