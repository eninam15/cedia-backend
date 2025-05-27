import { Injectable } from '@nestjs/common'
import { DataSource, EntityManager } from 'typeorm'
import {
  ActualizarEntidadDto,
  CrearEntidadDto,
  FiltrosEntidadDto,
} from '../dto/entidad.dto'
import { Entidad } from '../entity/entidad.entity'
import { Order } from '@/common/constants'
import { EntidadEstado } from '../constants'

@Injectable()
export class EntidadRepository {
  constructor(private dataSource: DataSource) {}

  async listar(paginacionQueryDto: FiltrosEntidadDto) {
    const {
      limite,
      saltar,
      nombre,
      orden,
      sentido,
      codigoMefp,
      departamentos,
      niveles,
    } = paginacionQueryDto

    const query = this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select([
        'entidad.id',
        'entidad.nombre',
        'entidad.codigoMefp',
        'entidad.codigoDepartamento',
        'entidad.codigoNivel',
        'entidad.poblacionActual',
        'entidad.poblacionAnterior',
        'entidad.progresionPoblacional',
        'entidad.normaBasica',
        'entidad.estado',
      ])
      .take(limite)
      .skip(saltar)
    switch (orden) {
      case 'nombre':
        query.addOrderBy('entidad.nombre', sentido)
        break
      case 'poblacionActual':
        query.addOrderBy('entidad.poblacionActual', sentido)
        break
      case 'poblacionAnterior':
        query.addOrderBy('entidad.poblacionAnterior', sentido)
        break
      case 'progresionPoblacional':
        query.addOrderBy('entidad.progresionPoblacional', sentido)
        break
      case 'codigoMefp':
        query.addOrderBy('entidad.codigoMefp', sentido)
        break
      case 'codigoNivel':
        query.addOrderBy('entidad.codigoNivel', sentido)
        break
      case 'superficie':
        query.addOrderBy('entidad.superficie', sentido)
        break
      default:
        query.addOrderBy('entidad.id', Order.ASC)
    }
    if (nombre) {
      query.andWhere('entidad.nombre ilike :nombre', {
        nombre: `%${nombre}%`,
      })
    }
    if (codigoMefp) {
      query.andWhere('entidad.codigoMefp = :codigo', {
        nombre: codigoMefp,
      })
    }
    if (departamentos) {
      query.andWhere('entidad.codigoDepartamento IN(:...codigoDepartamento)', {
        codigoDepartamento: departamentos,
      })
    }
    if (niveles) {
      query.andWhere('entidad.codigoNivel IN(:...codigoNivel)', {
        codigoNivel: niveles,
      })
    }
    return await query.getManyAndCount()
  }

  async listarPorNiveles() {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select([
        'entidad.id',
        'entidad.codigoNivel',
        'entidad.nombre',
        'entidad.codigoMefp',
        'entidad.codigoDepartamento',
        'entidad.coordenadasGeograficas',
      ])
      .where('entidad.estado = :estado', { estado: EntidadEstado.ACTIVE })
      .orderBy('entidad.codigoNivel', Order.ASC)
      .getMany()
  }

  async crear(
    entidadDto: CrearEntidadDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource).getRepository(Entidad).save(
      new Entidad({
        nombre: entidadDto.nombre,
        codigoMefp: entidadDto.codigoMefp,
        codigoDepartamento: entidadDto.codigoDepartamento,
        codigoNivel: entidadDto.codigoNivel,
        poblacionActual: entidadDto.poblacionActual,
        poblacionAnterior: entidadDto.poblacionAnterior,
        normaBasica: entidadDto.normaBasica,
        estado: EntidadEstado.ACTIVE,
        usuarioCreacion: usuarioAuditoria,
      })
    )
  }

  async actualizar(
    idEntidad: string,
    entidadDto: ActualizarEntidadDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource).getRepository(Entidad).update(
      idEntidad,
      new Entidad({
        nombre: entidadDto.nombre,
        codigoMefp: entidadDto.codigoMefp,
        codigoDepartamento: entidadDto.codigoDepartamento,
        codigoNivel: entidadDto.codigoNivel,
        poblacionActual: entidadDto.poblacionActual,
        poblacionAnterior: entidadDto.poblacionAnterior,
        normaBasica: entidadDto.normaBasica,
        usuarioModificacion: usuarioAuditoria,
        estado: entidadDto.estado,
      })
    )
  }

  async obtenerPorId(id: string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .where('entidad.id = :id', { id })
      .getOne()
  }
}
