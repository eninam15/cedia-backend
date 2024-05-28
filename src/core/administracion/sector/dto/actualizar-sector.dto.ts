import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsOptional } from 'class-validator'

export class ActualizarSectorDto {
  @ApiProperty()
  @IsOptional()
  estado?: string | null

  @ApiProperty()
  @IsNotEmpty()
  codigoSector?: string

  @ApiProperty()
  @IsOptional()
  nombre?: string | null

  @ApiProperty()
  @IsOptional()
  nombreCorto?: string | null

  @ApiProperty()
  @IsOptional()
  tipoSector?: string | null

  @ApiProperty()
  @IsOptional()
  colorPrimario?: string | null

  @ApiProperty()
  @IsOptional()
  esEliminado?: boolean | null

  @ApiProperty()
  @IsOptional()
  fechaInicio?: Date | null

  @ApiProperty()
  @IsOptional()
  fechaFin?: Date | null

  @ApiProperty()
  @IsOptional()
  colorSecundario?: string | null

}
