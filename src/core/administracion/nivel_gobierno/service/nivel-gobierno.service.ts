import { BaseService } from '@/common/base'
import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { NivelGobiernoRepository } from '../repository/nivel-gobierno.repository'
import { Messages } from '@/common/constants/response-messages'
import { Status } from '@/common/constants'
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
