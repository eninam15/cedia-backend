import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsOptional } from 'class-validator'
import { VistasVisualizadasDto } from './crear-subsector.dto'
import { Type } from 'class-transformer'
import {
  ValidateNested,
  IsString,
} from '@/common/validation'

export class ActualizarSubSectorDto {
  @ApiProperty()
  @IsOptional()
  estado?: string | null

  @ApiProperty()
  @IsOptional()
  nombre?: string

  @ApiProperty()
  @IsOptional()
  nombreCorto?: string | null

  @ApiProperty()
  @IsNotEmpty()
  codigoSubSector?: string 

  @ApiProperty()
  @IsOptional()
  icono?: string | null

  // @ApiProperty()
  // @IsOptional()
  // tipoDatoGeneral?: boolean | null

  @ApiProperty()
  @ValidateNested()
  @Type(() => VistasVisualizadasDto)
  vistasVisualizadas?: VistasVisualizadasDto

  @ApiProperty()
  @IsOptional()
  esEliminado?: boolean | null
  
  @ApiProperty()
  @IsOptional()
  idSector?: string | null


}
