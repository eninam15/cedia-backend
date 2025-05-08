import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { IsOptional, IsString, MaxLength } from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'

export class BaseSubvariableDto {
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsString()
  @MaxLength(100)
  nombre: string

  @ApiProperty({ example: 'STR' })
  @IsString()
  @MaxLength(10)
  codigoTipo: string

  @ApiProperty({ example: 'true' })
  @IsString()
  @MaxLength(10)
  agrupador: string

  @ApiProperty({ example: 'false' })
  @IsString()
  @MaxLength(10)
  cruceVariable: string
}
export class FiltrosSubvariableDto extends PaginacionQueryDto {
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsOptional()
  readonly nombre?: string

  @ApiProperty({ example: 'STR' })
  @IsOptional()
  readonly codigoTipo?: string
}

export class CrearSubvariableDto extends BaseSubvariableDto {}

export class ActualizarSubvariableDto extends PartialType(BaseSubvariableDto) {
  @ApiProperty({ example: 'ACTIVO' })
  @IsString()
  @IsOptional()
  estado?: string
}
