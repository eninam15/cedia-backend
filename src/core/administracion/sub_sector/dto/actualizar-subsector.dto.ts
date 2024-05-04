import { ApiProperty } from '@nestjs/swagger'
import { IsOptional } from 'class-validator'

export class ActualizarSubSectorDto {
  @ApiProperty()
  @IsOptional()
  estado?: string | null

  @ApiProperty()
  @IsOptional()
  nombre?: string

  @ApiProperty()
  @IsOptional()
  nombreCorto?: string | null

  @ApiProperty()
  @IsOptional()
  icono?: string | null

  @ApiProperty()
  @IsOptional()
  esEliminado?: boolean | null
  
  @ApiProperty()
  @IsOptional()
  idSector?: string | null

  @ApiProperty()
  @IsOptional()
  idGrafico?: string | null

}
