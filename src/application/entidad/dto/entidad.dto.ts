import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import {
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  IsString,
  MaxLength,
} from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'
import { Transform } from 'class-transformer'

export class BaseEntidadDto {
  @ApiProperty({ example: 'Sucre' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string

  @ApiProperty({ example: '1001' })
  @IsNumberString({ no_symbols: true })
  @IsNotEmpty()
  @MaxLength(10)
  codigoMefp: string

  @ApiProperty({ example: 'LPZ' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  codigoDepartamento: string

  @ApiProperty({ example: 'GMUN' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  codigoNivel: string

  @ApiProperty({ example: '321123' })
  @IsNumberString({ no_symbols: true })
  @IsNotEmpty()
  @MaxLength(10)
  poblacionActual: number

  @ApiProperty({ example: '321123' })
  @IsNumberString({ no_symbols: true })
  @IsOptional()
  @MaxLength(10)
  poblacionAnterior?: number

  @ApiProperty({ example: '/normas/123.pdf' })
  @IsString()
  @IsOptional()
  normaBasica?: string
}
export class FiltrosEntidadDto extends PaginacionQueryDto {
  @ApiProperty({ example: 'Sucre' })
  @IsOptional()
  readonly nombre?: string

  @ApiProperty({ example: '1001' })
  @IsOptional()
  readonly codigoMefp?: string

  @ApiProperty({ example: 'GMUN' })
  @IsOptional()
  @Transform(({ value }) => value.split(','))
  readonly niveles?: string

  @ApiProperty({ example: '321' })
  @IsOptional()
  @Transform(({ value }) => value.split(','))
  readonly departamentos?: string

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
