import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { Items } from '../entity/items.entity'

import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { CrearItemDto } from '../dto/crear-items.dto'
import { ActualizarItemDto } from '../dto/actualizar-items.dto'

@Injectable()
export class ItemsRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Items)
      .createQueryBuilder('items')
      .innerJoin('items.variables', 'variables')
      .select([
        'items.id',
        'items.nombre',
        'items.nombreCorto',
        'items.color',
        'items.icono',
        'items.posicion',
        'items.esAgrupador',
        'items.estado',
        'variables',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Items)
      .createQueryBuilder('items')
      .innerJoin('items.variables', 'variables')
      .select([
        'items.id',
        'items.nombre',
        'items.nombreCorto',
        'items.color',
        'items.icono',
        'items.posicion',
        'items.esAgrupador',
        'items.estado',
        'variables',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('items.nombre', sentido)
        break

      case 'posicion':
        query.addOrderBy('items.posicion', sentido)
        break
      default:
        query.addOrderBy('items.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('items.nombre ilike :filtro', { filtro: `%${filtro}%` })
        })
      )
    }

    query.andWhere(
      new Brackets((qb) => {
        qb.orWhere({ esEliminado: false })
      })
    )
    return await query.getManyAndCount()
  }

  async listarItemPorIdVariable(id: string) {
    return await this.dataSource
      .getRepository(Items)
      .createQueryBuilder('items')
      .select([
        'items.id',
        'items.nombre',
        'items.nombreCorto',
        'items.esAgrupador',
        'items.estado',
        'items.idTipoDato',
      ])
      .where({ estado: Status.ACTIVE, idVariable: id, esEliminado: false })
      .orderBy('items.id', 'ASC')
      .getMany()
  }

  async buscarPorNombreItem(nombre: string, transaction?: EntityManager) {
    const repo = transaction
      ? transaction.getRepository(Items)
      : this.dataSource.getRepository(Items)
    return await repo
      .createQueryBuilder('nombre')
      .where({ nombre: nombre })
      .getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(Items)
      .createQueryBuilder('items')
      .where({ id: id })
      .getOne()
  }

  async crear(
    itemDto: CrearItemDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (
      transaction?.getRepository(Items) ?? this.dataSource.getRepository(Items)
    ).save(
      new Items({
        nombre: itemDto?.nombre,
        nombreCorto: itemDto?.nombreCorto,
        color: itemDto?.color,
        icono: itemDto?.icono,
        posicion: itemDto?.posicion,
        esAgrupador: itemDto?.esAgrupador,
        cruceVariable: itemDto?.cruceVariable,
        idVariable: itemDto?.idVariable,
        idTipoDato: itemDto?.idTipoDato,
        esEliminado: false,
        usuarioCreacion: usuarioAuditoria,
      })
    )
  }

  async actualizar(
    id: string,
    itemDto: ActualizarItemDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(Items)
      : this.dataSource.getRepository(Items)

    const datosActualizar = new Items({
      estado: itemDto.estado || undefined,
      nombre: itemDto.nombre || undefined,
      nombreCorto: itemDto.nombreCorto || undefined,
      color: itemDto.color || undefined,
      icono: itemDto.icono || undefined,
      posicion: itemDto.posicion || undefined,
      esAgrupador: itemDto.esAgrupador,
      cruceVariable: itemDto?.cruceVariable,
      usuarioModificacion: usuarioAuditoria,
      idVariable: itemDto.idVariable || undefined,
      esEliminado: itemDto.esEliminado || undefined,
      idTipoDato: itemDto.idTipoDato || undefined,
    })
    return await repo.update(id, datosActualizar)
  }
}
