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

export class CrearGraficoDto {
  @ApiProperty({ example: 'Grafico nuevo' })
  @IsOptional()
  @IsString()
  titulo?: string

  @ApiProperty({ example: '#354445' })
  @IsOptional()
  @IsString()
  colorFondoTitulo?: string

  @ApiProperty({ example: '100' })
  @IsOptional()
  @IsString()
  ancho?: string


  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  esEliminado?: boolean

  @ApiProperty({ example: 'id de la tabla tipo_grafico' })
  @IsOptional()
  @IsString()
  idTipoGrafico?: string


  estado?: string
}
