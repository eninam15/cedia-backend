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

import { ItemsService } from '../service/items.service'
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
import { CrearItemDto } from '../dto/crear-items.dto'
import { ActualizarItemDto } from '../dto/actualizar-items.dto'

@ApiTags('Items')
@Controller('items')
export class ItemsController extends BaseController {
  constructor(private itemsService: ItemsService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de items activas' })
  @Get()
  async listar() {
    const result = await this.itemsService.listar()
    return this.successList(result)
  }

  @ApiOperation({
    summary: 'API para obtener el listado de todos los items',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('todos')
  async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
    const result = await this.itemsService.listarTodos(paginacionQueryDto)
    return this.successListRows(result)
  }

  @ApiOperation({
    summary: 'API para obtener el listado de variables de un sub sector',
  })
  @Get('list/variable/:id')
  async listarItemPorIdVariable(@Param() params: ParamIdDto) {
    const { id: idVariable } = params
    const result = await this.itemsService.listarItemPorIdVariable(idVariable)
    return this.successList(result)
  }

  @ApiOperation({ summary: 'API para crear un item' })
  @ApiBody({
    type: CrearItemDto,
    description:
      'Esta API permite crear un nuevo item utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  async crear(@Req() req: Request, @Body() itemDto: CrearItemDto) {
    const usuarioAuditoria = this.getUser(req)
    const result = await this.itemsService.crear(itemDto, usuarioAuditoria)
    return this.successCreate(result)
  }

  @ApiOperation({ summary: 'API para actualizar un item' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiBody({
    type: ActualizarItemDto,
    description:
      'Esta API permite actualizar un item existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @Patch(':id')
  async actualizar(
    @Param() params: ParamIdDto,
    @Req() req: Request,
    @Body() itemDto: ActualizarItemDto
  ) {
    const { id: idItem } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.itemsService.actualizar(
      idItem,
      itemDto,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  // activar item
  @ApiOperation({ summary: 'Activa un item' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/activacion')
  async activar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idItem } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.itemsService.activar(idItem, usuarioAuditoria)
    return this.successUpdate(result)
  }

  // inactivar item
  @ApiOperation({ summary: 'Inactiva un item' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/inactivacion')
  async inactivar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idItem } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.itemsService.inactivar(idItem, usuarioAuditoria)
    return this.successUpdate(result)
  }

  @ApiOperation({ summary: 'Activa un item para cruce variable' })
  @ApiBearerAuth()
  @ApiProperty({
    type: ParamIdDto,
  })
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/activacionCruceVariable')
  async toggleActivacion(
    @Req() req: Request,
    @Param() params: ParamIdDto,
    @Body() body: { estado: boolean }
  ) {
    const { id: idItem } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.itemsService.cambiarEstadoCruceVariable(
      idItem,
      body.estado,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  // Eliminar item
  @ApiOperation({ summary: 'Elimina un item' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/eliminar')
  async eliminar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idItem } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.itemsService.eliminar(idItem, usuarioAuditoria)
    return this.successUpdate(result)
  }
}
