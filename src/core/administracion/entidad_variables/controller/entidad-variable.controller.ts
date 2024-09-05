import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common'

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
import { EntidadVariableService } from '../service/entidad-variable.service'
import { EntidadService } from '../../entidad/service/entidad.service'
import { CrearEntidadVariablesDto } from '../dto/creat-entidad-variables.dto'
import { ActualizarEntidadVariableDto } from '../dto/actualizar-entidad-variable.dto'
import { LOTE_TAMANO } from '../constant'

@ApiTags('EntidadVariable')
@Controller('entidadvariable')
export class EntidadVariableController extends BaseController {
  constructor(
    private entidadVariableService: EntidadVariableService,
    private entidadService: EntidadService
  ) {
    super()
  }

  @ApiOperation({
    summary: 'API para obtener el listado de entidade-variable activas',
  })
  @Get()
  async listar() {
    const result = await this.entidadVariableService.listar()
    return this.successList(result)
  }

  @ApiOperation({
    summary: 'API para obtener el listado de todas las entidade-variable',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('todos')
  async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
    const result =
      await this.entidadVariableService.listarTodos(paginacionQueryDto)
    return this.successListRows(result)
  }

  @ApiOperation({
    summary: 'API para obtener la cantidad de registros de una variable',
  })
  @Get('cantidad/variable/:id')
  async contarPorIdVariable(@Param() params: ParamIdDto) {
    const { id: idVariable } = params
    const count =
      await this.entidadVariableService.contarPorIdVariable(idVariable)
    return { count }
  }

  @ApiOperation({
    summary: 'API para obtener un registro de entidadVariable de una variable',
  })
  @Get('registro/variable/:id')
  async mostrarUnRegistroPorIdVariable(@Param() params: ParamIdDto) {
    const { id: idVariable } = params
    const registro =
      await this.entidadVariableService.mostrarUnRegistroPorIdVariable(
        idVariable
      )
    return registro
  }

  @ApiOperation({
    summary: 'API para obtener registros de entidadVariable de una variable',
  })
  @Get('list/variable/:id')
  async mostrarRegistrosPorIdVariable(@Param() params: ParamIdDto) {
    const { id: idVariable } = params
    const result =
      await this.entidadVariableService.mostrarRegistrosPorIdVariable(
        idVariable
      )
    return this.successList(result)
  }

  @ApiOperation({ summary: 'API para crear una entidad-variable' })
  @ApiBody({
    type: CrearEntidadVariablesDto,
    description:
      'Esta API permite crear una nueva entidad-variable utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  async crear(
    @Req() req: Request,
    @Body() entidadVariableDto: CrearEntidadVariablesDto
  ) {
    const usuarioAuditoria = this.getUser(req)
    const datosJson = entidadVariableDto.datosJson
    const batchSize = LOTE_TAMANO

    const lotes: CrearEntidadVariablesDto[] = []
    const codigosEntidad = datosJson.map((objeto) => objeto.ENTIDAD)

    const entidades =
      await this.entidadService.obtnerPorCodigoEntidades(codigosEntidad)

    const entidadMap = new Map(
      entidades.map((entidad) => [
        entidad.codigoEntidad,
        { id: entidad.id, codigoEntidad: entidad.codigoEntidad },
      ])
    )

    try {
      for (const objeto of datosJson) {
        const { ENTIDAD, ...resto } = objeto

        const codigoEntidad = String(ENTIDAD)
        const entidadInfo = entidadMap.get(codigoEntidad)

        if (entidadInfo) {
          entidadVariableDto.idEntidad = entidadInfo.id
        }

        entidadVariableDto.datoRegistro = resto
        lotes.push({ ...entidadVariableDto })

        if (lotes.length === batchSize) {
          await this.entidadVariableService.crearLote(lotes, usuarioAuditoria)
          lotes.length = 0
        }
      }
      if (lotes.length > 0) {
        await this.entidadVariableService.crearLote(lotes, usuarioAuditoria)
      }

      return this.successCreate({
        message: 'Entidades-variables creadas correctamente.',
      })
    } catch (error) {
      throw new InternalServerErrorException('Error al procesar la solicitud.')
    }
  }

  @ApiOperation({ summary: 'API para actualizar una entidad-variable' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiBody({
    type: ActualizarEntidadVariableDto,
    description:
      'Esta API permite actualizar una entidad-variable existente utilizando los datos proporcionados en el cuerpo de la solicitud.',
    required: true,
  })
  @Patch(':id')
  async actualizar(
    @Param() params: ParamIdDto,
    @Req() req: Request,
    @Body() entidadVariableDto: ActualizarEntidadVariableDto
  ) {
    const { id: idEntidadVariable } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.entidadVariableService.actualizar(
      idEntidadVariable,
      entidadVariableDto,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  // Eliminar entidad
  @ApiOperation({ summary: 'Elimina un entidad-variable' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/eliminar')
  async eliminar(@Req() req: Request, @Param() params: ParamIdDto) {
    const { id: idEntidadVariable } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.entidadVariableService.eliminar(
      idEntidadVariable,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }

  // Eliminar entidad variable por id Variable
  @ApiOperation({ summary: 'Elimina un entidad-variable por id Variable' })
  @ApiProperty({
    type: ParamIdDto,
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, CasbinGuard)
  @Patch('/:id/eliminar-idvariable')
  async eliminarPorIdVariable(
    @Req() req: Request,
    @Param() params: ParamIdDto
  ) {
    const { id: idVariable } = params
    const usuarioAuditoria = this.getUser(req)
    const result = await this.entidadVariableService.eliminarPorIdVariable(
      idVariable,
      usuarioAuditoria
    )
    return this.successUpdate(result)
  }
}
