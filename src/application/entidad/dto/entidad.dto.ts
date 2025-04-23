import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { IsOptional, IsString, MaxLength } from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'

export class BaseEntidadDto {
  @ApiProperty({ example: '' })
  @IsString()
  @MaxLength(100)
  nombre: string

  @ApiProperty({ example: '1001' })
  @IsString()
  @MaxLength(10)
  codigoMefp: string

  @ApiProperty({ example: 'LPZ' })
  @IsString()
  @MaxLength(20)
  codigoDepartamento: string

  @ApiProperty({ example: '' })
  @IsString()
  @MaxLength(40)
  codigoNivel: string

  @ApiProperty({ example: '321' })
  @IsString()
  @MaxLength(40)
  poblacion: string

  @ApiProperty({ example: '23' })
  @IsString()
  @MaxLength(40)
  superficie: string
}
export class FiltrosEntidadDto extends PaginacionQueryDto {
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsOptional()
  readonly nombre?: string
  @ApiProperty({ example: '' })
  @IsOptional()
  readonly poblacion?: string
  @ApiProperty({ example: '' })
  @IsOptional()
  readonly codigoMefp?: string
  @ApiProperty({ example: '' })
  @IsOptional()
  readonly codigoNivel?: string
  @ApiProperty({ example: '' })
  @IsOptional()
  readonly superficie?: string
}

export class CrearEntidadDto extends BaseEntidadDto {}

export class ActualizarEntidadDto extends PartialType(BaseEntidadDto) {
  @ApiProperty({ example: 'ACTIVO' })
  @IsString()
  @IsOptional()
  estado?: string
}
