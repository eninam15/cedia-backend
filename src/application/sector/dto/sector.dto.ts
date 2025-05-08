import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'

export class BaseSectorDto {
  @ApiProperty({ example: '#FF5733' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  colorPrimario: string

  @ApiProperty({ example: '#33C3FF' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  colorSecundario: string

  @ApiProperty({ example: '#8D33FF' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  colorTerciario: string

  @ApiProperty({ example: 'Ficha de Datos Fiscales' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string
}
export class FiltrosSectorDto extends PaginacionQueryDto {
  @ApiProperty({ example: 'Ficha de Datos Fiscales' })
  @IsOptional()
  readonly nombre?: string
}

export class CrearSectorDto extends BaseSectorDto {}

export class ActualizarSectorDto extends PartialType(BaseSectorDto) {
  @ApiProperty({ example: 'ACTIVO' })
  @IsString()
  @IsOptional()
  estado?: string
}
