import { BaseService } from '@/common/base'
import { Inject, Injectable } from '@nestjs/common'
import { CategoriaEntidadRepository } from '../repository/categoria-entidad.repository'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class CategoriaEntidadService extends BaseService {
  constructor(
    @Inject(CategoriaEntidadRepository)
    private categoriaRepositorio: CategoriaEntidadRepository
  ) {
    super()
  }

  async listar() {
    return await this.categoriaRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.categoriaRepositorio.listarTodos(paginacionQueryDto)
  }

 
}
