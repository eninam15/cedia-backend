import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { IsOptional, IsString, MaxLength } from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'

export class BaseVariableDto {
  //TODO: preguntar que debe ir en los examples y el atributo dimension
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsString()
  @MaxLength(100)
  nombre: string

  @ApiProperty({ example: 'GBH' })
  @IsString()
  @MaxLength(40)
  codigoGrafica: string

  @ApiProperty({
    example: 'La gráfica ayuda a visualizar desequilibrios multidimensionales',
  })
  @IsString()
  @MaxLength(300)
  descripcion: string

  @ApiProperty({ example: '100' })
  @IsString()
  @MaxLength(10)
  dimension: string

  @ApiProperty({ example: '1' })
  @IsString()
  idSubsector: string
}
export class FiltrosVariableDto extends PaginacionQueryDto {
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsOptional()
  readonly nombre?: string

  @ApiProperty({ example: 'GBH' })
  @IsOptional()
  readonly codigoGrafica?: string

  @ApiProperty({
    example: 'La gráfica ayuda a visualizar desequilibrios multidimensionales',
  })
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
