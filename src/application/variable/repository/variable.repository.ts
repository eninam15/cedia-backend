import { Injectable } from '@nestjs/common'
import { DataSource, EntityManager } from 'typeorm'
import {
  ActualizarVariableDto,
  CrearVariableDto,
  FiltrosVariableDto,
} from '../dto/variable.dto'
import { Variable } from '../entity/variable.entity'
import { Order } from '@/common/constants'
import { VariableEstado } from '../constants'

@Injectable()
export class VariableRepository {
  constructor(private dataSource: DataSource) {}

  async listar(paginacionQueryDto: FiltrosVariableDto) {
    const { limite, saltar, nombre, orden, sentido } = paginacionQueryDto

    const query = this.dataSource
      .getRepository(Variable)
      .createQueryBuilder('variable')
      .select([
        'variable.id',
        'variable.nombre',
        'variable.codigoGrafica',
        'variable.descripcion',
        'variable.dimension',
        'variable.idSubsector',
      ])
      .take(limite)
      .skip(saltar)
    switch (orden) {
      case 'nombre':
        query.addOrderBy('variable.nombre', sentido)
        break
      case 'codigoGrafica':
        query.addOrderBy('variable.codigoGrafica', sentido)
        break
      case 'descripcion':
        query.addOrderBy('variable.descripcion', sentido)
        break
      default:
        query.addOrderBy('variable.id', Order.ASC)
    }
    if (nombre) {
      query.andWhere('variable.nombre ilike :nombre', {
        nombre: `%${nombre}%`,
      })
    }
    return await query.getManyAndCount()
  }

  async crear(
    variableDto: CrearVariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource).getRepository(Variable).save(
      new Variable({
        nombre: variableDto.nombre,
        codigoGrafica: variableDto.codigoGrafica,
        descripcion: variableDto.descripcion,
        dimension: variableDto.dimension,
        idSubsector: variableDto.idSubsector,
        estado: VariableEstado.ACTIVE,
        usuarioCreacion: usuarioAuditoria,
      })
    )
  }

  async actualizar(
    idVariable: string,
    variableDto: ActualizarVariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (transaction ?? this.dataSource)
      .getRepository(Variable)
      .update(
        idVariable,
        new Variable({
          nombre: variableDto.nombre,
          codigoGrafica: variableDto.codigoGrafica,
          descripcion: variableDto.descripcion,
          dimension: variableDto.dimension,
          idSubsector: variableDto.idSubsector,
          usuarioModificacion: usuarioAuditoria,
          estado: variableDto.estado || undefined,
        })
      )
  }

  async obtenerPorId(id: string) {
    return await this.dataSource
      .getRepository(Variable)
      .createQueryBuilder('variable')
      .where('variable.id = :id', { id })
      .getOne()
  }
}
