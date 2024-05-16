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
    PreconditionFailedException,
  } from '@nestjs/common'
  
  //import { EntidadService } from '../service/entidad.service'
  //import { SectorService } from '../service/sector.service'
  import { SubSectorService } from '../service/subsector.service'
  import { BaseController } from '@/common/base'
  import { CasbinGuard } from '../guards/casbin.guard'
  //import { CrearEntidadDto } from '../dto/entidad.dto'
  //import { CrearSectorDto } from '../dto/crear-sector.dto'
  import { CrearSubSectorDto } from '../dto/crear-subsector.dto'
  //import { ActualizarEntidadDto } from '../dto/actualizar-entidad.dto'
  //import { ActualizarSectorDto } from '../dto/actualizar-sector.dto'
  import { ActualizarSubSectorDto } from '../dto/actualizar-subsector.dto'
  import { ParamIdDto } from '@/common/dto/params-id.dto'
  import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
  
  import {
    ApiBearerAuth,
    ApiBody,
    ApiOperation,
    ApiProperty,
    ApiTags,
  } from '@nestjs/swagger'
  import { Request } from 'express'
  import { JwtAuthGuard } from '@/core/authentication/guards/jwt-auth.guard'
  
  @ApiTags('SubSector')
  @Controller('subsector')
  export class SubSectorController extends BaseController {
    constructor(private subSectorService: SubSectorService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de sub sectores activas' })
    @Get()
    async listar() {
      const result = await this.subSectorService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({
      summary: 'API para obtener el listado de todos los sub sectores',
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.subSectorService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('sector/:id')
    async listarTodosIdSector(@Query() paginacionQueryDto: PaginacionQueryDto, @Param() params: ParamIdDto) {
      const { id: idSector } = params
      const result = await this.subSectorService.listarTodosIdSector(idSector,paginacionQueryDto)
      return this.successListRows(result)
    }

    @ApiOperation({ summary: 'API para obtener el listado de sub sectores activas con sus variables' })
    @Get('sectorlist/:id')
    async listarPorIdSector(@Param() params: ParamIdDto) {
      const { id: idSector } = params
      const result = await this.subSectorService.listarPorIdSector(idSector)
      return this.successList(result)
    }

    @ApiOperation({ summary: 'API para obtener el listado de sub sectores con sus variables e Items' })
    @Get('variables/itemlist/:id')
    async listarSubSectorVariablesItemPorIdSector(@Param() params: ParamIdDto) {
      const { id: idSector } = params
      const result = await this.subSectorService.listarSubSectorVariablesItemPorIdSector(idSector)
      return this.successList(result)
    }

    @ApiOperation({ summary: 'API para obtener el listado de sub sectores de un sector' })
    @Get('list/sector/:id')
    async listarSubSectorPorIdSector(@Param() params: ParamIdDto) {
      const { id: idSector } = params
      const result = await this.subSectorService.listarSubSectorPorIdSector(idSector)
      return this.successList(result)
    }
  
    @ApiOperation({ summary: 'API para crear un SubSector' })
    @ApiBody({
      type: CrearSubSectorDto,
      description:
        'Esta API permite crear un nuevo SubSector utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    async crear(@Req() req: Request, @Body() subSectorDto: CrearSubSectorDto) {
      const usuarioAuditoria = this.getUser(req)
      const result = await this.subSectorService.crear(subSectorDto, usuarioAuditoria)
      return this.successCreate(result)
    }
  
    @ApiOperation({ summary: 'API para actualizar un SubSector' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @ApiBody({
      type: ActualizarSubSectorDto,
      description:
        'Esta API permite actualizar un SubSector existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @Patch(':id')
    async actualizar(
      @Param() params: ParamIdDto,
      @Req() req: Request,
      @Body() subSectorDto: ActualizarSubSectorDto
    ) {
      const { id: idSubSector } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.subSectorService.actualizar(
        idSubSector,
        subSectorDto,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
    // activar sub sector
    @ApiOperation({ summary: 'Activa un SubSector' })
    @ApiBearerAuth()
    @ApiProperty({
      type: ParamIdDto,
    })
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/activacion')
    async activar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idSubSector } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.subSectorService.activar(idSubSector, usuarioAuditoria)
      return this.successUpdate(result)
    }
  
    // inactivar sub sector
    @ApiOperation({ summary: 'Inactiva un SubSector' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/inactivacion')
    async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idSubSector } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.subSectorService.inactivar(
        idSubSector,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
    // Eliminar sub sector
    @ApiOperation({ summary: 'Elimina un SubSector' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/eliminar')
    async eliminar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idSubSector } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.subSectorService.eliminar(idSubSector, usuarioAuditoria)
      return this.successUpdate(result)
    }
  
  }
  