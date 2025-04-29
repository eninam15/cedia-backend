import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'

export class BaseEntidadDto {
  @ApiProperty({ example: 'Sucre' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string

  @ApiProperty({ example: '1001' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  codigoMefp: string

  @ApiProperty({ example: 'LPZ' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  codigoDepartamento: string

  @ApiProperty({ example: '' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  codigoNivel: string

  @ApiProperty({ example: '321123' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  poblacion: string

  @ApiProperty({ example: '13.14' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  superficie: string
}
export class FiltrosEntidadDto extends PaginacionQueryDto {
  @ApiProperty({ example: 'Sucre' })
  @IsOptional()
  readonly nombre?: string

  @ApiProperty({ example: '1001' })
  @IsOptional()
  readonly codigoMefp?: string

  @ApiProperty({ example: '' })
  @IsOptional()
  readonly codigoNivel?: string

  @ApiProperty({ example: '321' })
  @IsOptional()
  readonly poblacion?: string

  @ApiProperty({ example: '13.14' })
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
