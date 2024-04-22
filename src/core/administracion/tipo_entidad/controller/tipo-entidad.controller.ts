import { Controller, Get, Query } from '@nestjs/common'
import { TipoEntidadService } from '../service/tipo-entidad.service'
import { BaseController } from '@/common/base'

import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

import { ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('Nivel')
@Controller('tipo-entidad')
export class TipoEntidadController extends BaseController {
  constructor(private tipoService: TipoEntidadService) {
    super()
  }

  @ApiOperation({
    summary: 'API para obtener el listado de tipos de entidad activos',
  })
  @Get()
  async listar() {
    const result = await this.tipoService.listar()
    return this.successList(result)
  }

  @ApiOperation({
    summary: 'API para obtener el listado de todos los tipos de entidad',
  })
  @Get('todos')
  async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
    const result = await this.tipoService.listarTodos(paginacionQueryDto)
    return this.successListRows(result)
  }
}
