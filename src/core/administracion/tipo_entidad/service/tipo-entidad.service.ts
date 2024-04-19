import { BaseService } from '@/common/base'
import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { TipoEntidadRepository } from '../repository/tipo-entidad.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class TipoEntidadService extends BaseService {
  constructor(
    @Inject(TipoEntidadRepository)
    private tipoENtidadRepositorio: TipoEntidadRepository
  ) {
    super()
  }

  async listar() {
    return await this.tipoENtidadRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.tipoENtidadRepositorio.listarTodos(paginacionQueryDto)
  }
  
}
