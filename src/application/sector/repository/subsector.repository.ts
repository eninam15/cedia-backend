import { Injectable } from '@nestjs/common'
import { DataSource, EntityManager } from 'typeorm'
import {
  ActualizarSubsectorDto,
  CrearSubsectorDto,
  FiltrosSubsectorDto,
} from '../dto/subsector.dto'
import { Subsector } from '../entity/subsector.entity'
import { Order } from '@/common/constants'
import { SubsectorEstado } from '../constants'

@Injectable()
export class SubsectorRepository {
  constructor(private dataSource: DataSource) {}

  async listar(paginacionQueryDto: FiltrosSubsectorDto) {
    const { limite, saltar, nombre, orden, sentido } = paginacionQueryDto

    const query = this.dataSource
      .getRepository(Subsector)
      .createQueryBuilder('subsector')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.icono',
        'subsector.idSector',
        'subsector.estado',
      ])
      .take(limite)
      .skip(saltar)
    switch (orden) {
      case 'nombre':
        query.addOrderBy('subsector.nombre', sentido)
        break
      default:
        query.addOrderBy('subsector.id', Order.ASC)
    }
    if (nombre) {
      query.andWhere('subsector.nombre ilike :nombre', {
        nombre: `%${nombre}%`,
      })
    }
    return await query.getManyAndCount()
  }

  async crear(
    subsectorDto: CrearSubsectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource).getRepository(Subsector).save(
      new Subsector({
        nombre: subsectorDto.nombre,
        icono: subsectorDto.icono,
        idSector: subsectorDto.idSector,
        estado: SubsectorEstado.ACTIVE,
        usuarioCreacion: usuarioAuditoria,
      })
    )
  }

  async actualizar(
    idSubsector: string,
    subsectorDto: ActualizarSubsectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource)
      .getRepository(Subsector)
      .update(
        idSubsector,
        new Subsector({
          nombre: subsectorDto.nombre,
          icono: subsectorDto.icono,
          idSector: subsectorDto.idSector,
          usuarioModificacion: usuarioAuditoria,
          estado: subsectorDto.estado || undefined,
        })
      )
  }

  async obtenerPorId(id: string) {
    return await this.dataSource
      .getRepository(Subsector)
      .createQueryBuilder('subsector')
      .where('subsector.id = :id', { id })
      .getOne()
  }
}
