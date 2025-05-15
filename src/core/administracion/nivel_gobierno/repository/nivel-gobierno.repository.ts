import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { Nivel_Gobierno } from '../entity/nivel_gobierno.entity'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class NivelGobiernoRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Nivel_Gobierno)
      .createQueryBuilder('nivelgob')
      .select([
        'nivelgob.id',
        'nivelgob.nombre',
        'nivelgob.nombreCorto',
        'nivelgob.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Nivel_Gobierno)
      .createQueryBuilder('nivelgob')
      .select([
        'nivelgob.id',
        'nivelgob.nombre',
        'nivelgob.nombreCorto',
        'nivelgob.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('nivelgob.nombre', sentido)
        break
      case 'estado':
        query.addOrderBy('nivelgob.estado', sentido)
        break
      default:
        query.addOrderBy('nivelgob.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('nivelgob.nombre ilike :filtro', { filtro: `%${filtro}%` })
        })
      )
    }
    return await query.getManyAndCount()
  }

  async buscarPorNombreNivelGobierno(
    nombre: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(Nivel_Gobierno)
      : this.dataSource.getRepository(Nivel_Gobierno)
    return await repo
      .createQueryBuilder('nombre')
      .where({ nombre: nombre })
      .getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(Nivel_Gobierno)
      .createQueryBuilder('nivelgob')
      .where({ id: id })
      .getOne()
  }
}
