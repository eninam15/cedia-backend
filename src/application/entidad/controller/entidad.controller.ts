import { BaseController } from '@/common/base'
import { JwtAuthGuard } from '@/core/authentication/guards/jwt-auth.guard'
import { CasbinGuard } from '@/core/authorization/guards/casbin.guard'
import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiProperty,
  ApiTags,
} from '@nestjs/swagger'
import { EntidadService } from '../service/entidad.service'
import {
  ActualizarEntidadDto,
  CrearEntidadDto,
  FiltrosEntidadDto,
} from '../dto/entidad.dto'
import { ParamIdDto } from '@/common/dto/params-id.dto'
import { FileInterceptor } from '@nestjs/platform-express'
import { excelFileFilter } from '@/common/utils/file-upload.utils'

@Controller('entidad2')
@ApiTags('Entidad2')
export class EntidadController extends BaseController {
  constructor(private entidadService: EntidadService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de entidades' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Get()
  async listar(@Query() paginacionQueryDto: FiltrosEntidadDto) {
    const resultado = await this.entidadService.listar(paginacionQueryDto)
    return this.successListRows(resultado)
  }

  @ApiOperation({ summary: 'API para obtener el listado de entidades' })
  //TODO: Analizar si es necesario restricciones para el servicio
  @Get('niveles')
  async listarPorNiveles() {
    const resultado = await this.entidadService.listarPorNiveles()
    return this.successList(resultado)
  }

  @ApiOperation({ summary: 'API para crear una nueva entidad' })
  @ApiBearerAuth()
  @ApiBody({
    type: CrearEntidadDto,
    description:
      'Esta API permite crear una nueva entidad utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @UseInterceptors(
    FileInterceptor('coordenadas', { fileFilter: excelFileFilter })
  )
  @Post()
  async crear(
    @Req() req: Request,
    //TODO: Revisar tipo de dato, dependencia Multer version 2.0.0
    @UploadedFile() coordenadas: any,
    @Body() entidadDto: CrearEntidadDto
  ) {
    const usuarioAuditoria = this.getUser(req)
    const resultado = await this.entidadService.crear(
      entidadDto,
      usuarioAuditoria
    )
    return this.successCreate(resultado)
  }

  @ApiOperation({ summary: 'API para actualizar una entidad existente' })
  @ApiBearerAuth()
  @ApiBody({
    type: ActualizarEntidadDto,
    description:
      'Esta API permite actualizar una entidad existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @UseInterceptors(
    FileInterceptor('coordenadas', { fileFilter: excelFileFilter })
  )
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id')
  async actualizar(
    @Param('id') idEntidad: string,
    @Req() req: Request,
    //TODO: Revisar tipo de dato, dependencia Multer version 2.0.0
    @UploadedFile() coordenadas: any,
    @Body() entidadDto: ActualizarEntidadDto
  ) {
    const usuarioAuditoria = this.getUser(req)
    const result = await this.entidadService.actualizar(
      idEntidad,
      entidadDto,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para inactivar una entidad existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/inactivacion')
  async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idEntidad } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.entidadService.inactivar(
      idEntidad,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para activar una entidad existente' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch(':id/activacion')
  async activar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idEntidad } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.entidadService.activar(
      idEntidad,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }
}
