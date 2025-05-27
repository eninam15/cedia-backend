import { Injectable } from '@nestjs/common'
import { DataSource, EntityManager } from 'typeorm'
import {
  ActualizarSectorDto,
  CrearSectorDto,
  FiltrosSectorDto,
} from '../dto/sector.dto'
import { Sector } from '../entity/sector.entity'
import { SectorEstado } from '../constants'
import { Order } from '@/common/constants'

@Injectable()
export class SectorRepository {
  constructor(private dataSource: DataSource) {}

  async listar(paginacionQueryDto: FiltrosSectorDto) {
    const { limite, saltar, nombre, orden, sentido } = paginacionQueryDto

    const query = this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .leftJoinAndSelect('sector.subsectores', 'subsector')
      .leftJoinAndSelect('subsector.visualizaciones', 'visualizacion')
      .select([
        'sector.id',
        'sector.nombre',
        'sector.colorPrimario',
        'sector.colorSecundario',
        'sector.colorTerciario',
        'sector.estado',
        'subsector.id',
        'subsector.nombre',
        'subsector.icono',
        'visualizacion.id',
        'visualizacion.codigoVista',
      ])
      .take(limite)
      .skip(saltar)
    switch (orden) {
      case 'nombre':
        query.addOrderBy('sector.nombre', sentido)
        break
      default:
        query.addOrderBy('sector.id', Order.ASC)
    }
    if (nombre) {
      query.andWhere('sector.nombre ilike :nombre', { nombre: `%${nombre}%` })
    }
    return await query.getManyAndCount()
  }

  async listarConSubsectoresVariables() {
    return await this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .leftJoinAndSelect('sector.subsectores', 'subsector')
      .leftJoinAndSelect('subsector.variables', 'variable')
      .select([
        'sector.id',
        'sector.nombre',
        'sector.colorPrimario',
        'sector.colorSecundario',
        'sector.colorTerciario',
        'subsector.id',
        'subsector.nombre',
        'subsector.icono',
        'variable.id',
        'variable.nombre',
        'variable.codigoGrafica',
        'variable.dimension',
      ])
      .getMany()
  }

  async crear(
    sectorDto: CrearSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource).getRepository(Sector).save(
      new Sector({
        nombre: sectorDto.nombre,
        colorPrimario: sectorDto.colorPrimario,
        colorSecundario: sectorDto.colorSecundario,
        colorTerciario: sectorDto.colorTerciario,
        estado: SectorEstado.ACTIVE,
        usuarioCreacion: usuarioAuditoria,
      })
    )
  }

  async actualizar(
    idSector: string,
    sectorDto: ActualizarSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource).getRepository(Sector).update(
      idSector,
      new Sector({
        nombre: sectorDto.nombre,
        colorPrimario: sectorDto.colorPrimario,
        colorSecundario: sectorDto.colorSecundario,
        colorTerciario: sectorDto.colorTerciario,
        usuarioModificacion: usuarioAuditoria,
        estado: sectorDto.estado || undefined,
      })
    )
  }

  async obtenerPorId(id: string) {
    return await this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .where('sector.id = :id', { id })
      .getOne()
  }
}
