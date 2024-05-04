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
  import { GraficoService } from '../service/grafico.service'
  import { BaseController } from '@/common/base'
  import { CasbinGuard } from '../guards/casbin.guard'
  //import { CrearEntidadDto } from '../dto/entidad.dto'
  //import { ActualizarEntidadDto } from '../dto/actualizar-entidad.dto'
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
  
  @ApiTags('Grafico')
  @Controller('grafico')
  export class GraficoController extends BaseController {
    constructor(private graficoService: GraficoService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de graficos' })
    @Get()
    async listar() {
      const result = await this.graficoService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({
      summary: 'API para obtener el listado de todas los graficos',
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.graficoService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }
  
   /* @ApiOperation({
      summary: 'API para obtener el listado de entidades que son departamento',
    })
    @Get('departamentos')
    async listarDepartamentos() {
      const result = await this.entidadService.listarDepartamentos()
      return this.successList(result)
    }
  
    @ApiOperation({ summary: 'API para crear una entidad' })
    @ApiBody({
      type: CrearEntidadDto,
      description:
        'Esta API permite crear una nueva entidad utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    async crear(@Req() req: Request, @Body() entidadDto: CrearEntidadDto) {
      const usuarioAuditoria = this.getUser(req)
      if (
        entidadDto.idNivelGobierno !== '1' &&
        entidadDto.codigoDepartamento === ''
      ) {
        throw new PreconditionFailedException(
          'Para el nivel de gobierno seleccionado, debe seleccionar un Departamento'
        )
      }
      const result = await this.entidadService.crear(entidadDto, usuarioAuditoria)
      return this.successCreate(result)
    }
  
    @ApiOperation({ summary: 'API para actualizar una entidad' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @ApiBody({
      type: ActualizarEntidadDto,
      description:
        'Esta API permite actualizar una entidad existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @Patch(':id')
    async actualizar(
      @Param() params: ParamIdDto,
      @Req() req: Request,
      @Body() entidadDto: ActualizarEntidadDto
    ) {
      const { id: idEntidad } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.entidadService.actualizar(
        idEntidad,
        entidadDto,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
    
    @ApiOperation({ summary: 'Activa una entidad' })
    @ApiBearerAuth()
    @ApiProperty({
      type: ParamIdDto,
    })
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/activacion')
    async activar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idEntidad } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.entidadService.activar(
        idEntidad,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
    
    @ApiOperation({ summary: 'Inactiva un entidad' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/inactivacion')
    async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idEntidad } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.entidadService.inactivar(
        idEntidad,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
    @ApiOperation({
      summary: 'API para obtener datos generales',
    })
    @Get('/:id/datos-generales')
    async datosGenerales(@Param() params: ParamIdDto) {
      const { id: codigoEntidad } = params
      const result = await this.entidadService.datosGenerales(codigoEntidad)
      return this.successList(result)
    }
  
    @ApiOperation({
      summary: 'API para obtener el listado de entidades para mapa',
    })
    @Get('entidades-mapa')
    async listarEntidadesMapa() {
      const result = await this.entidadService.listarEntidadesMapa()
      return this.successList(result)
    }
  
    @ApiOperation({ summary: 'API para obtener entidades de tipo de gobierno' })
    @Get('/:nivelGobierno')
    async listarEntidadNivelGobierno(
      @Query('nivelGobierno') nivelGobierno: string
    ) {
      const result =
        await this.entidadService.listarEntidadNivelGobierno(nivelGobierno)
      return this.successList(result)
    }
  
    
    @ApiOperation({ summary: 'Elimina un entidad' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/eliminar')
    async eliminar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idEntidad } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.entidadService.eliminar(
        idEntidad,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }*/
  }
  