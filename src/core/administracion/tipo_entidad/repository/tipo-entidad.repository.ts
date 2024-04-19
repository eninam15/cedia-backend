import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { Tipo_Entidad } from '../entity/tipo_entidad.entity'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class TipoEntidadRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Tipo_Entidad)
      .createQueryBuilder('tipo')
      .select([
        'tipo.id',
        'tipo.nombre',
        'tipo.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Tipo_Entidad)
      .createQueryBuilder('tipo')
      .select([
        'tipo.id',
        'tipo.nombre',
        'tipo.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('tipo.nombre', sentido)
        break
      case 'estado':
        query.addOrderBy('tipo.estado', sentido)
        break
      default:
        query.addOrderBy('tipo.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('tipo.nombre ilike :filtro', { filtro: `%${filtro}%` })
         // qb.orWhere('rol.rol ilike :filtro', { filtro: `%${filtro}%` })
        })
      )
    }
    return await query.getManyAndCount()
  }

  async buscarPorNombreTipoEntidad(nombre: string, transaction?: EntityManager) {
    const repo = transaction
      ? transaction.getRepository(Tipo_Entidad)
      : this.dataSource.getRepository(Tipo_Entidad)
    return await repo.createQueryBuilder('nombre').where({ nombre: nombre }).getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(Tipo_Entidad)
      .createQueryBuilder('tipo')
      .where({ id: id })
      .getOne()
  }

  
}
