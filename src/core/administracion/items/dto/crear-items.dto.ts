import { ApiProperty } from '@nestjs/swagger'
import { IsString } from '@/common/validation'
import { IsBoolean, IsOptional } from 'class-validator'

export class CrearItemDto {
  @ApiProperty({ example: 'gobierno autonomo de montero' })
  @IsOptional()
  @IsString()
  nombre?: string

  @ApiProperty({ example: 'GADM' })
  @IsOptional()
  @IsString()
  nombreCorto?: string

  @ApiProperty({ example: 'color de la variable #E72B5B' })
  @IsOptional()
  @IsString()
  color?: string

  @ApiProperty({ example: 'trash' })
  @IsOptional()
  @IsString()
  icono?: string

  @ApiProperty({ example: '1' })
  @IsOptional()
  @IsString()
  posicion?: string

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsString()
  esEliminado?: boolean

  @ApiProperty({ example: false })
  @IsOptional()
  @IsBoolean()
  esAgrupador?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  cruceVariable?: boolean

  @ApiProperty({ example: 'id de la tabla variables' })
  @IsOptional()
  @IsString()
  idVariable?: string

  @ApiProperty({ example: 'id tipo de dato' })
  @IsOptional()
  @IsString()
  idTipoDato?: string

  estado?: string
}
