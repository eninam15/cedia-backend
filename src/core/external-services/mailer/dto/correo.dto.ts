import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class CorreoDto {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ example: 'lherediav95@gmail.com' })
  email: string

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'correo de prueba' })
  subject: string

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'hola esto es un correo de prueba' })
  content: string
}
