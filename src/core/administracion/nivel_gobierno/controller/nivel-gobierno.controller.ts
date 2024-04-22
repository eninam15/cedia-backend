import { Controller, Get, Query } from '@nestjs/common'
import { NivelGobiernoService } from '../service/nivel-gobierno.service'
import { BaseController } from '@/common/base'

import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('Nivel')
@Controller('nivel-gobierno')
export class NivelGobiernoController extends BaseController {
  constructor(private nivelgobService: NivelGobiernoService) {
    super()
  }

  @ApiOperation({
    summary: 'API para obtener el listado de niveles de gobierno activos',
  })
  @Get()
  async listar() {
    const result = await this.nivelgobService.listar()
    return this.successList(result)
  }

  @ApiOperation({
    summary: 'API para obtener el listado de todos los niveles de gobierno',
  })
  @Get('todos')
  async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
    const result = await this.nivelgobService.listarTodos(paginacionQueryDto)
    return this.successListRows(result)
  }
}
