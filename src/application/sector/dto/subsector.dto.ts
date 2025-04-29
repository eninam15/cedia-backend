import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'

export class BaseSubsectorDto {
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string

  @ApiProperty({ example: 'edit_note' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  icono: string

  @ApiProperty({ example: '1' })
  @IsString()
  @IsNotEmpty()
  idSector: string
}
export class FiltrosSubsectorDto extends PaginacionQueryDto {
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsOptional()
  readonly nombre?: string
}

export class CrearSubsectorDto extends BaseSubsectorDto {}

export class ActualizarSubsectorDto extends PartialType(BaseSubsectorDto) {
  @ApiProperty({ example: 'ACTIVO' })
  @IsString()
  @IsOptional()
  estado?: string
}
