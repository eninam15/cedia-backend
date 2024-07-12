import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty } from 'class-validator'

export class CrearCategoriaEntidadDto {
  /*@IsNotEmpty()
  @ApiProperty({ example: 'CONSULTA' })
  rol: string*/

  @IsNotEmpty()
  @ApiProperty({ example: 'Consulta' })
  nombre: string

  /*@ApiProperty({ example: 'Descripción' })
  @IsNotEmpty()
  descripcion: string*/

  @ApiProperty({ example: 'ACTIVO' })
  estado?: string
}
