import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { Categoria_Entidad } from '../entity/categoria_entidad.entity'
import { CrearCategoriaEntidadDto } from '../dto/crear-categoria-entidad.dto'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class CategoriaEntidadRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Categoria_Entidad)
      .createQueryBuilder('categoria_entidad')
      .select([
        'categoria_entidad.id',
        'categoria_entidad.nombre',
        'categoria_entidad.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Categoria_Entidad)
      .createQueryBuilder('categoria_entidad')
      .select([
        'categoria_entidad.id',
        'categoria_entidad.nombre',
        'categoria_entidad.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('categoria_entidad.nombre', sentido)
        break
      case 'estado':
        query.addOrderBy('categoria_entidad.estado', sentido)
        break
      default:
        query.addOrderBy('categoria_entidad.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('categoria_entidad.nombre ilike :filtro', { filtro: `%${filtro}%` })
        
        })
      )
    }
    return await query.getManyAndCount()
  }

  async buscarPorNombreCategoriaENtidad(nombre: string, transaction?: EntityManager) {
    const repo = transaction
      ? transaction.getRepository(Categoria_Entidad)
      : this.dataSource.getRepository(Categoria_Entidad)
    return await repo.createQueryBuilder('nombre').where({ nombre: nombre }).getOne()
  }

 

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(Categoria_Entidad)
      .createQueryBuilder('categoria_entidad')
      .where({ id: id })
      .getOne()
  }

 
}
