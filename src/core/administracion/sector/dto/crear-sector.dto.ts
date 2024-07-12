import { ApiProperty } from '@nestjs/swagger'
import {
  IsNotEmpty,
  IsString,
} from '@/common/validation'
import { IsOptional } from 'class-validator'

export class CrearSectorDto {
  @ApiProperty({ example: '1011' })
  @IsNotEmpty()
  @IsString()
  codigoSector: string

  @ApiProperty({ example: 'Fichas departamental' })
  @IsOptional()
  @IsString()
  nombre?: string

  @ApiProperty({ example: 'FD' })
  @IsOptional()
  @IsString()
  nombreCorto?: string


  @ApiProperty({ example: '#1FCB97' })
  @IsOptional()
  @IsString()
  colorPrimario?: string

  @ApiProperty({ example: false })
  @IsOptional()
  @IsString()
  esEliminado?: boolean

  @ApiProperty({ example: '2024-05-01' })
  @IsOptional()
  @IsString()
  fechaInicio?: Date

  @ApiProperty({ example: '2024-05-01' })
  @IsOptional()
  @IsString()
  fechaFin?: Date

  @ApiProperty({ example: '#ED8D33' })
  @IsOptional()
  @IsString()
  colorSecundario?: string

  estado?: string
}
