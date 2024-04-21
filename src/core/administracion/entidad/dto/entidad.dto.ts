import { ApiProperty } from '@nestjs/swagger'
import {
  CorreoLista,
  IsEmail,
  IsNotEmpty,
  ValidateNested,
  IsString,
} from '@/common/validation'
import { IsNumber, IsOptional } from 'class-validator'

//import { PersonaDto } from './persona.dto'
import { Type } from 'class-transformer'

export class CrearEntidadDto {
  @ApiProperty({ example: '1011' })
  @IsOptional()
  @IsString()
  codigoEntidad?: string
  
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
  coordenadasGeografica?: string

  @ApiProperty({ example: 'Sucre' })
  @IsOptional()
  @IsString()
  nombreGam?: string

  @ApiProperty({ example: 'id de la tabla categoria' })
  @IsOptional()
  @IsString()
  idCategoria?: string

  @ApiProperty({ example: 'id de la tabla nivel_gobierno' })
  @IsOptional()
  @IsString()
  idNivelGobierno?: string

  @ApiProperty({ example: 'id de la tabla tipo_entidad' })
  @IsOptional()
  @IsString()
  idTipoEntidad?: string
  estado?: string
   
}
