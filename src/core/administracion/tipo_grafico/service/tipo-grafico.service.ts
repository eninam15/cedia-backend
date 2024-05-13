import { BaseService } from '@/common/base'
import {
  Inject,
  Injectable,
  NotFoundException,
  PreconditionFailedException,
} from '@nestjs/common'

import { TipoGraficoRepository } from '../repository/tipo-grafico.repository'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class TipoGraficoService extends BaseService {
  constructor(
    @Inject(TipoGraficoRepository)
    private tipoGraficoRepositorio: TipoGraficoRepository
  ) {
    super()
  }

  async listar() {
    return await this.tipoGraficoRepositorio.listar()
  }



  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    return await this.tipoGraficoRepositorio.listarTodos(paginacionQueryDto)
  }



}
