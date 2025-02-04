import { ApiProperty } from '@nestjs/swagger'
import { IsOptional } from 'class-validator'

export class ActualizarItemDto {
  @ApiProperty()
  @IsOptional()
  estado?: string | null

  @ApiProperty()
  @IsOptional()
  nombre?: string | null

  @ApiProperty()
  @IsOptional()
  nombreCorto?: string | null

  @ApiProperty()
  @IsOptional()
  color?: string | null

  @ApiProperty()
  @IsOptional()
  icono?: string | null

  @ApiProperty()
  @IsOptional()
  posicion?: string | null

  @ApiProperty()
  @IsOptional()
  esEliminado?: boolean | null

  @ApiProperty()
  @IsOptional()
  esAgrupador?: boolean | null

  @ApiProperty()
  @IsOptional()
  cruceVariable?: boolean | null

  @ApiProperty()
  @IsOptional()
  idVariable?: string | null

  @ApiProperty()
  @IsOptional()
  idTipoDato?: string | null
}
