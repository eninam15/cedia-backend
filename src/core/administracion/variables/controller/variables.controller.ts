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
  
  import { VariablesService } from '../service/variables.service'
  import { BaseController } from '@/common/base'
  import { CasbinGuard } from '../guards/casbin.guard'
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
  import { CrearVariablesDto } from '../dto/cear-variables.dto'
  import { ActualizarVariablesDto } from '../dto/actualizar-variables.dto'
  
  @ApiTags('Variables')
  @Controller('variables')
  export class VariablesController extends BaseController {
    constructor(private variablesService: VariablesService) {
      super()
    }
  
    @ApiOperation({ summary: 'API para obtener el listado de variables activas' })
    @Get()
    async listar() {
      const result = await this.variablesService.listar()
      return this.successList(result)
    }
  
    @ApiOperation({
      summary: 'API para obtener el listado de todas las variables',
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('todos')
    async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
      const result = await this.variablesService.listarTodos(paginacionQueryDto)
      return this.successListRows(result)
    }

    @ApiOperation({ summary: 'API para obtener el listado de variables de un sub sector' })
    @Get('list/subsector/:id')
    async listarVariablesPorIdSubSector(@Param() params: ParamIdDto) {
      const { id: idSubSector } = params
      const result = await this.variablesService.listarVariablesPorIdSubSector(idSubSector)
      return this.successList(result)
    }
  

  
    @ApiOperation({ summary: 'API para crear una variable' })
    @ApiBody({
      type: CrearVariablesDto,
      description:
        'Esta API permite crear una nueva variable utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    async crear(@Req() req: Request, @Body() variablesDto: CrearVariablesDto) {
      const usuarioAuditoria = this.getUser(req)
      const result = await this.variablesService.crear(variablesDto, usuarioAuditoria)
      return this.successCreate(result)
    }
  
    @ApiOperation({ summary: 'API para actualizar una variable' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @ApiBody({
      type: ActualizarVariablesDto,
      description:
        'Esta API permite actualizar una variable existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
      required: true,
    })
    @Patch(':id')
    async actualizar(
      @Param() params: ParamIdDto,
      @Req() req: Request,
      @Body() variableDto: ActualizarVariablesDto
    ) {
      const { id: idVariable } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.variablesService.actualizar(
        idVariable,
        variableDto,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
    // activar variable
    @ApiOperation({ summary: 'Activa una variable' })
    @ApiBearerAuth()
    @ApiProperty({
      type: ParamIdDto,
    })
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/activacion')
    async activar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idVariable } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.variablesService.activar(
        idVariable,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
    // inactivar variable
    @ApiOperation({ summary: 'Inactiva un variable' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/inactivacion')
    async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idVariable } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.variablesService.inactivar(
        idVariable,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  
  
  
    // Eliminar variable
    @ApiOperation({ summary: 'Elimina un variable' })
    @ApiProperty({
      type: ParamIdDto,
    })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, CasbinGuard)
    @Patch('/:id/eliminar')
    async eliminar(@Req() req: Request, @Param() params: ParamIdDto) {
      const { id: idVariable } = params
      const usuarioAuditoria = this.getUser(req)
      const result = await this.variablesService.eliminar(
        idVariable,
        usuarioAuditoria
      )
      return this.successUpdate(result)
    }
  }
  