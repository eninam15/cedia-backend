import { BaseService } from '@/common/base'
import { Inject, Injectable } from '@nestjs/common'
import { NivelGobiernoRepository } from '../repository/nivel-gobierno.repository'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class NivelGobiernoService extends BaseService {
  constructor(
    @Inject(NivelGobiernoRepository)
    private nivelGobiernoRepositorio: NivelGobiernoRepository
  ) {
    super()
  }

  async listar() {
    return await this.nivelGobiernoRepositorio.listar()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.nivelGobiernoRepositorio.listarTodos(paginacionQueryDto)
  }

 
}
