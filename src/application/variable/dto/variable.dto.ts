import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { IsOptional, IsString, MaxLength } from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'

export class BaseVariableDto {
  //TODO: preguntar que debe ir en los examples
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsString()
  @MaxLength(100)
  nombre: string

  @ApiProperty({ example: '' })
  @IsString()
  @MaxLength(40)
  codigoGrafica: string

  @ApiProperty({ example: 'aca es como un pie de grafica de cada una' })
  @IsString()
  @MaxLength(300)
  descripcion: string

  @ApiProperty({ example: 'esto supongo por porcentajes' })
  @IsString()
  @MaxLength(100)
  dimension: string

  @ApiProperty({ example: '1' })
  @IsString()
  idSubsector: string
}
export class FiltrosVariableDto extends PaginacionQueryDto {
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsOptional()
  readonly nombre?: string
  @ApiProperty({ example: '' })
  @IsOptional()
  readonly codigoGrafica?: string
  @ApiProperty({ example: '' })
  @IsOptional()
  readonly descripcion?: string
}

export class CrearVariableDto extends BaseVariableDto {}

export class ActualizarVariableDto extends PartialType(BaseVariableDto) {
  @ApiProperty({ example: 'ACTIVO' })
  @IsString()
  @IsOptional()
  estado?: string
}
