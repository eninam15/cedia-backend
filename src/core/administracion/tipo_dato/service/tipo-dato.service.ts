import { BaseService } from '@/common/base'
import { Inject, Injectable } from '@nestjs/common'
import { TipoDatoRepository } from '../repository/tipo-dato.repository'

@Injectable()
export class TipoDatoService extends BaseService {
  constructor(
    @Inject(TipoDatoRepository)
    private tipoDatoRepositorio: TipoDatoRepository
  ) {
    super()
  }

  async listar() {
    return await this.tipoDatoRepositorio.listar()
  }
}
