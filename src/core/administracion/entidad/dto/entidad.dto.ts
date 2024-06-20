import { ApiProperty } from '@nestjs/swagger'
import {
  IsNotEmpty,
  IsString,
} from '@/common/validation'
import { IsOptional } from 'class-validator'

export class CrearEntidadDto {
  @ApiProperty({ example: '1011' })
  @IsNotEmpty()
  @IsString()
  codigoEntidad: string

  @ApiProperty({ example: '1, o chuquisaca' })
  @IsOptional()
  @IsString()
  codigoDepartamento?: string

  @ApiProperty({ example: 'gobierno autonomo de montero' })
  @IsOptional()
  @IsString()
  nombre?: string

  @ApiProperty({ example: 'nombre del archivo json con las coordenadas' })
  @IsOptional()
  @IsString()
  coordenadasGeograficas?: []

  @ApiProperty({ example: 'Sucre' })
  @IsOptional()
  @IsString()
  nombreGam?: string

  @ApiProperty({ example: '0' })
  @IsOptional()
  @IsString()
  esEliminado?: boolean

  @ApiProperty({ example: 'id de la tabla categoria' })
  @IsOptional()
  @IsString()
  idCategoria?: string | null

  @ApiProperty({ example: 'id de la tabla nivel_gobierno' })
  @IsOptional()
  @IsString()
  idNivelGobierno?: string

  estado?: string
}
