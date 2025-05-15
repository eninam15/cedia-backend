import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { TipoGrafico } from '../entity/tipo_grafico.entity'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class TipoGraficoRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(TipoGrafico)
      .createQueryBuilder('tipografico')
      .select([
        'tipografico.id',
        'tipografico.descripcion',
        'tipografico.nombre',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(TipoGrafico)
      .createQueryBuilder('tipografico')
      .select([
        'tipografico.id',
        'tipografico.descripcion',
        'tipografico.nombre',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'descripcion':
        query.addOrderBy('tipografico.descripcion', sentido)
        break

      default:
        query.addOrderBy('tipografico.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('tipografico.descripcion ilike :filtro', {
            filtro: `%${filtro}%`,
          })
        })
      )
    }

    // query.andWhere(
    //   new Brackets((qb) => {
    //     qb.orWhere({ esEliminado: false })
    //   })
    // )
    return await query.getManyAndCount()
  }

  async buscarPorDescripcionTipoGrafico(
    descripcion: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(TipoGrafico)
      : this.dataSource.getRepository(TipoGrafico)
    return await repo
      .createQueryBuilder('descripcion')
      .where({ descripcion: descripcion })
      .getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(TipoGrafico)
      .createQueryBuilder('tipografico')
      .where({ id: id })
      .getOne()
  }
}
