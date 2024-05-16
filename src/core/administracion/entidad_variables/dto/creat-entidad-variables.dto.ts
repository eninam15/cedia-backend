import { ApiProperty } from '@nestjs/swagger'
import {
  CorreoLista,
  IsEmail,
  IsNotEmpty,
  ValidateNested,
  IsString,
} from '@/common/validation'
import { IsBoolean, IsNumber, IsOptional } from 'class-validator'
import { Type } from 'class-transformer'

export class CrearEntidadVariablesDto {
  @ApiProperty({ example: '{"municipios":"34","recurso":"100234"}' })
  @IsOptional()
  datoRegistro?: Record<string, any> | null

  @ApiProperty({ example: 'true' })
  @IsOptional()
  @IsBoolean()
  esEliminado?: boolean

  @ApiProperty({ example: '23' })
  @IsOptional()
  @IsString()
  idEntidad?: string

  @ApiProperty({ example: '21' })
  @IsOptional()
  @IsString()
  idVariable?: string

  estado?: string
}
