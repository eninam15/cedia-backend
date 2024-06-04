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
  general?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  sectorial?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  comparativa?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  cruce_variable?: boolean

  @ApiProperty({ example: 'false' })
  @IsOptional()
  @IsBoolean()
  georreferenciacion?: boolean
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

  // @ApiProperty({ example: 'true' })
  // @IsOptional()
  // @IsBoolean()
  // tipoDatoGeneral?: boolean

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
