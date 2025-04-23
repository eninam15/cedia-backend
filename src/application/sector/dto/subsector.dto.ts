import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { IsOptional, IsString, MaxLength } from '@/common/validation'
import { ApiProperty, PartialType } from '@nestjs/swagger'

export class BaseSubsectorDto {
  @ApiProperty({ example: 'Indicadores de desarrollo humano' })
  @IsString()
  @MaxLength(100)
  nombre: string

  @ApiProperty({ example: 'edit_note' })
  @IsString()
  @MaxLength(40)
  icono: string

  @ApiProperty({ example: '1' })
  @IsString()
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
