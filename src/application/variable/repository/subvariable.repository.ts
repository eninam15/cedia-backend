import { Injectable } from '@nestjs/common'
import { DataSource, EntityManager } from 'typeorm'
import {
  ActualizarSubvariableDto,
  CrearSubvariableDto,
  FiltrosSubvariableDto,
} from '../dto/subvariable.dto'
import { Subvariable } from '../entity/subvariable.entity'
import { Order } from '@/common/constants'
import { SubvariableEstado } from '../constants'

@Injectable()
export class SubvariableRepository {
  constructor(private dataSource: DataSource) {}

  async listar(paginacionQueryDto: FiltrosSubvariableDto) {
    const { limite, saltar, nombre, orden, sentido } = paginacionQueryDto

    const query = this.dataSource
      .getRepository(Subvariable)
      .createQueryBuilder('subvariable')
      .select([
        'subvariable.id',
        'subvariable.nombre',
        'subvariable.codigoTipo',
        'subvariable.agrupador',
        'subvariable.cruceVariable',
        'subvariable.estado',
      ])
      .take(limite)
      .skip(saltar)
    switch (orden) {
      case 'nombre':
        query.addOrderBy('subvariable.nombre', sentido)
        break
      case 'codigoTipo':
        query.addOrderBy('subvariable.codigoTipo', sentido)
        break
      default:
        query.addOrderBy('subvariable.id', Order.ASC)
    }
    if (nombre) {
      query.andWhere('subvariable.nombre ilike :nombre', {
        nombre: `%${nombre}%`,
      })
    }
    return await query.getManyAndCount()
  }

  async crear(
    subvariableDto: CrearSubvariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource)
      .getRepository(Subvariable)
      .save(
        new Subvariable({
          nombre: subvariableDto.nombre,
          codigoTipo: subvariableDto.codigoTipo,
          agrupador: subvariableDto.agrupador,
          cruceVariable: subvariableDto.cruceVariable,
          estado: SubvariableEstado.ACTIVE,
          usuarioCreacion: usuarioAuditoria,
        })
      )
  }

  async actualizar(
    idSubvariable: string,
    subvariableDto: ActualizarSubvariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource)
      .getRepository(Subvariable)
      .update(
        idSubvariable,
        new Subvariable({
          nombre: subvariableDto.nombre,
          codigoTipo: subvariableDto.codigoTipo,
          agrupador: subvariableDto.agrupador,
          cruceVariable: subvariableDto.cruceVariable,
          usuarioModificacion: usuarioAuditoria,
          estado: subvariableDto.estado || undefined,
        })
      )
  }

  async obtenerPorId(id: string) {
    return await this.dataSource
      .getRepository(Subvariable)
      .createQueryBuilder('subvariable')
      .where('subvariable.id = :id', { id })
      .getOne()
  }
}
