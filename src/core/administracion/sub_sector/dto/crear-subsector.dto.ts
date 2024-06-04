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

export class VistasVisualizadasDto {
  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  datosGenerales?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  datosSectoriales?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  comparativaGGAA?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  cruceDeVariables?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  georeferenciaDeVariables?: boolean

}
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


  @ApiProperty()
  @ValidateNested()
  @Type(() => VistasVisualizadasDto)
  vistasVisualizadas: VistasVisualizadasDto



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
