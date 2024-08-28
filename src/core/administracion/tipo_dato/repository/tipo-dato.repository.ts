import { DataSource } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'

import { TipoDato } from '../entity/tipo_dato.entity'

@Injectable()
export class TipoDatoRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(TipoDato)
      .createQueryBuilder('tipo_dato')
      .select(['tipo_dato.id', 'tipo_dato.nombre', 'tipo_dato.descripcion'])
      .where({ estado: Status.ACTIVE })
      .andWhere('tipo_dato.esEliminado = :esEliminado', { esEliminado: false })
      .getMany()
  }
}
