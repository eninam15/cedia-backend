import { ApiProperty } from '@nestjs/swagger'
import {
  CorreoLista,
  IsEmail,
  IsNotEmpty,
  ValidateNested,
  IsString,
} from '@/common/validation'
import { IsBoolean, IsNumber, IsOptional,Validate } from 'class-validator'

import { Type } from 'class-transformer'

export class CrearSubSectorDto {
  @ApiProperty({ example: 'Sub sector fiscal' })
  @IsOptional()
  @IsString()
  nombre?: string

  @ApiProperty({ example: 'scfs' })
  @IsOptional()
  @IsString()
  nombreCorto?: string

  @ApiProperty({ example: 'FSCFG' })
  @IsNotEmpty()
  @IsString()
  codigoSubSector: string


  @ApiProperty({ example: 'edit' })
  @IsOptional()
  @IsString()
  icono?: string

  @ApiProperty({ example: 'true' })
  @IsOptional()
  @IsBoolean()
  tipoDatoGeneral?: boolean



  @ApiProperty({ example: false })
  @IsOptional()
  @IsString()
  esEliminado?: boolean

  @ApiProperty({ example: 'id de la tabla sector' })
  @IsOptional()
  @IsString()
  idSector?: string

  estado?: string
}
