import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common'

//import { EntidadService } from '../service/entidad.service'
import { SectorService } from '../service/sector.service'
import { BaseController } from '@/common/base'
import { CasbinGuard } from '../guards/casbin.guard'
//import { CrearEntidadDto } from '../dto/entidad.dto'
import { CrearSectorDto } from '../dto/crear-sector.dto'
//import { ActualizarEntidadDto } from '../dto/actualizar-entidad.dto'
import { ActualizarSectorDto } from '../dto/actualizar-sector.dto'
import { ParamIdDto } from '@/common/dto/params-id.dto'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiProperty,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger'
import { Request } from 'express'
import { JwtAuthGuard } from '@/core/authentication/guards/jwt-auth.guard'

@ApiTags('Sector')
@Controller('sector')
export class SectorController extends BaseController {
  constructor(private sectorService: SectorService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de sectores activas' })
  @Get()
  async listar() {
    const result = await this.sectorService.listar()
    return this.successList(result)
  }

  @ApiOperation({
    summary: 'API para obtener el listado de todos los sectores',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('todos')
  async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
    const result = await this.sectorService.listarTodos(paginacionQueryDto)
    return this.successListRows(result)
  }

  @ApiOperation({ summary: 'API para crear un Sector' })
  @ApiBody({
    type: CrearSectorDto,
    description:
      'Esta API permite crear un nuevo Sector utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  async crear(@Req() req: Request, @Body() sectorDto: CrearSectorDto) {
    const usuarioAuditoria = this.getUser(req)
    const result = await this.sectorService.crear(sectorDto, usuarioAuditoria)
    return this.successCreate(result)
  }

  @ApiOperation({ summary: 'API para actualizar un Sector' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiBody({
    type: ActualizarSectorDto,
    description:
      'Esta API permite actualizar un Sector existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @Patch(':id')
  async actualizar(
    @Param() params: ParamIdDto,
    @Req() req: Request,
    @Body() sectorDto: ActualizarSectorDto
  ) {
    const { id: idSector } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.sectorService.actualizar(
      idSector,
      sectorDto,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  // activar entidad
  @ApiOperation({ summary: 'Activa un Sector' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/activacion')
  async activar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSector } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.sectorService.activar(idSector, usuarioAuditoria)
    return this.successUpdate(result)
  }

  // inactivar entidad
  @ApiOperation({ summary: 'Inactiva un Sector' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/inactivacion')
  async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSector } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.sectorService.inactivar(
      idSector,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  // Eliminar sector
  @ApiOperation({ summary: 'Elimina un Sector' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/eliminar')
  async eliminar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idSector } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.sectorService.eliminar(idSector, usuarioAuditoria)
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'API para obtener sectores' })
  @Get('/filtro')
  async listarSector() {
    const result = await this.sectorService.listarSector()
    return this.successList(result)
  }

  @ApiOperation({
    summary: 'API para obtener datos generales',
  })
  @ApiQuery({
    name: 'codigoEntidad',
    description: 'Codigo entidad',
    required: false,
  })
  @ApiQuery({
    name: 'codigoEntidad2',
    description: 'Segundo codigo de entidad',
    required: false,
  })
  @ApiQuery({
    name: 'tipoSector',
    description: 'Tipo de sector (GENERO, FISCAL)',
    required: false,
  })
  @ApiQuery({
    name: 'tipoSector2',
    description: 'Tipo de sector2 (GENERO, FISCAL)',
    required: false,
  })
  @ApiQuery({
    name: 'vista',
    description: 'Vista (general,sectorial...)',
    required: false,
  })
  @Get('/datos-generales')
  async datosGenerales(
    @Query('codigoEntidad') codigoEntidad?: string,
    @Query('codigoEntidad2') codigoEntidad2?: string,
    @Query('tipoSector') tipoSector?: string,
    @Query('tipoSector2') tipoSector2?: string,
    @Query('vista') vista?: string
  ) {
    const result = await this.sectorService.datosGenerales(
      codigoEntidad,
      codigoEntidad2,
      tipoSector,
      tipoSector2,
      vista
    )
    return this.successList(result)
  }

  /* georeferencia de variable */
  @ApiOperation({
    summary: 'API para obtener datos generales',
  })
  @ApiQuery({
    name: 'tipoGobierno',
    description: 'tipo de gobierno',
    required: true,
  })
  @ApiQuery({
    name: 'tipoSector',
    description: 'Tipo de sector (GENERO, FISCAL)',
    required: true,
  })
  @Get('/georeferenciaVariable')
  async georeferenciaVariable(
    @Query('tipoGobierno') tipoGobierno: string,
    @Query('tipoSector') tipoSector: string
  ) {
    const result = await this.sectorService.georeferenciaVariable(
      tipoGobierno,
      tipoSector
    )
    return this.successList(result)
  }

  /* reporte general por ficha */
  @ApiOperation({
    summary: 'API para obtener datos de una ficha',
  })
  @ApiParam({ name: 'id', description: 'id de ficha' })
  @Get('/reporte/:id')
  async reporteGeneralel(@Param() params: ParamIdDto) {
    const { id: idFicha } = params
    const result = await this.sectorService.reporteGeneralel(idFicha)
    return this.successList(result)
  }

  @ApiOperation({
    summary: 'API para obtener datos del sector por nivel de gobierno',
  })
  @ApiQuery({
    name: 'nivelGobierno',
    description: 'Nivel de Gobierno',
    required: false,
  })
  @ApiQuery({
    name: 'tipoSector',
    description: 'Tipo de Sector',
    required: false,
  })
  @ApiQuery({
    name: 'vista',
    description: 'Vista (general,sectorial...)',
    required: false,
  })
  @Get('/comparativa')
  async comparativa(
    @Query('nivelGobierno') nivelGobierno?: string,
    @Query('tipoSector') tipoSector?: string,
    @Query('vista') vista?: string
  ) {
    const result = await this.sectorService.comparativa(
      nivelGobierno,
      tipoSector,
      vista
    )
    return this.successList(result)
  }
}
