import { Controller, Get, Query } from '@nestjs/common'
import { CategoriaEntidadService } from '../service/categoria-entidad.service'
import { BaseController } from '@/common/base'

import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

import { ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('Categoria')
@Controller('categoria')
export class CategoriaController extends BaseController {
  constructor(private categoriaService: CategoriaEntidadService) {
    super()
  }

  @ApiOperation({ summary: 'API para obtener el listado de Categorias' })
  @Get()
  async listar() {
    const result = await this.categoriaService.listar()
    return this.successList(result)
  }

  @ApiOperation({
    summary: 'API para obtener el listado de todas las Categorias',
  })
  @Get('todos')
  async listarTodos(@Query() paginacionQueryDto: PaginacionQueryDto) {
    const result = await this.categoriaService.listarTodos(paginacionQueryDto)
    return this.successListRows(result)
  }
}
