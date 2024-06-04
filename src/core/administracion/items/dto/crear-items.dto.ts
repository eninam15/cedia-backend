import { ApiProperty } from '@nestjs/swagger'
import {
  CorreoLista,
  IsEmail,
  IsNotEmpty,
  ValidateNested,
  IsString,
} from '@/common/validation'
import { IsBoolean, IsNumber, IsOptional } from 'class-validator'

//import { PersonaDto } from './persona.dto'
import { Type } from 'class-transformer'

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

  @ApiProperty({ example: 'id de la tabla variables' })
  @IsOptional()
  @IsString()
  idVariable?: string

  estado?: string
}
