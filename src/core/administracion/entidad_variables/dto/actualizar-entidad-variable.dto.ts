import { ApiProperty } from '@nestjs/swagger'
import { IsOptional } from 'class-validator'

export class ActualizarEntidadVariableDto {
  @ApiProperty()
  @IsOptional()
  estado?: string | null

  @ApiProperty()
  @IsOptional()
  datoRegistro?: Record<string, any> | null

  @ApiProperty()
  @IsOptional()
  esEliminado?: boolean | null

  @ApiProperty()
  @IsOptional()
  idEntidad?: string | null

  @ApiProperty()
  @IsOptional()
  idVariable?: string | null

}
