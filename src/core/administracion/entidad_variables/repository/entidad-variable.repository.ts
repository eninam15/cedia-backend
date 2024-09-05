import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { EntidadVariables } from '../entity/entidad-variables.entity'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { CrearEntidadVariablesDto } from '../dto/creat-entidad-variables.dto'
import { ActualizarEntidadVariableDto } from '../dto/actualizar-entidad-variable.dto'

@Injectable()
export class EntidadVariableRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(EntidadVariables)
      .createQueryBuilder('entidad_variables')
      .innerJoin('entidad_variables.variables', 'variables')
      .innerJoin('entidad_variables.entidad', 'entidad')
      .select([
        'entidad_variables.id',
        'entidad_variables.datoRegistro',
        'entidad_variables.esEliminado',

        'entidad',
        'variables',

        'entidad_variables.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(EntidadVariables)
      .createQueryBuilder('entidad_variables')
      .innerJoin('entidad_variables.variables', 'variables')
      .innerJoin('entidad_variables.entidad', 'entidad')
      .select([
        'entidad_variables.id',
        'entidad_variables.datoRegistro',
        'entidad_variables.esEliminado',

        'entidad',
        'variables',

        'entidad_variables.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'idEntidad':
        query.addOrderBy('entidad_variables.idEntidad', sentido)
        break
      default:
        query.addOrderBy('entidad_variables.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('variables.nombre ilike :filtro', {
            filtro: `%${filtro}%`,
          })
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

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(EntidadVariables)
      .createQueryBuilder('entidad_variables')
      .where({ id: id })
      .getOne()
  }

  async contarPorIdVariable(idVariable: string): Promise<number> {
    return await this.dataSource
      .getRepository(EntidadVariables)
      .createQueryBuilder('entidad_variables')
      .where('entidad_variables.idVariable = :idVariable', { idVariable })
      .andWhere('entidad_variables.estado = :estado', { estado: Status.ACTIVE })
      .andWhere('entidad_variables.esEliminado = :esEliminado', {
        esEliminado: false,
      })
      .getCount()
  }

  async mostrarUnRegistroPorIdVariable(idVariable: string) {
    return await this.dataSource
      .getRepository(EntidadVariables)
      .createQueryBuilder('entidad_variables')
      .select(['entidad_variables'])
      .where('entidad_variables.idVariable = :idVariable', { idVariable })
      .andWhere('entidad_variables.estado = :estado', { estado: Status.ACTIVE })
      .andWhere('entidad_variables.esEliminado = :esEliminado', {
        esEliminado: false,
      })
      .getOne()
  }

  async mostrarRegistrosPorIdVariable(idVariable: string) {
    return await this.dataSource
      .getRepository(EntidadVariables)
      .createQueryBuilder('entidad_variables')
      .innerJoin('entidad_variables.entidad', 'entidad')
      .select([
        'entidad_variables.id',
        'entidad_variables.datoRegistro',
        'entidad.codigoEntidad',
      ])
      .where('entidad_variables.idVariable = :idVariable', { idVariable })
      .andWhere('entidad_variables.estado = :estado', { estado: Status.ACTIVE })
      .andWhere('entidad_variables.esEliminado = :esEliminado', {
        esEliminado: false,
      })
      .getMany()
  }

  async eliminarPorIdVariable(
    idVariable: string,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(EntidadVariables)
      : this.dataSource.getRepository(EntidadVariables)

    const datosActualizar = new EntidadVariables({
      usuarioModificacion: usuarioAuditoria,
      esEliminado: true,
    })
    return await repo.update({ idVariable }, datosActualizar)
  }

  async crearLote(
    lotes: CrearEntidadVariablesDto[],
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const entidadesVariables = lotes.map((lote) => {
      return new EntidadVariables({
        datoRegistro: lote.datoRegistro,
        idEntidad: lote.idEntidad,
        idVariable: lote.idVariable,
        esEliminado: false,
        usuarioCreacion: usuarioAuditoria,
      })
    })

    try {
      return await (transaction ?? this.dataSource).transaction(
        async (manager) => {
          return await manager.save(entidadesVariables)
        }
      )
    } catch (error) {
      console.error('Error al guardar entidades variables en lote:', error)
      throw new Error(
        'Error al guardar entidades variables. Por favor, intente nuevamente.'
      )
    }
  }

  async actualizar(
    id: string,
    entidadVariableDto: ActualizarEntidadVariableDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(EntidadVariables)
      : this.dataSource.getRepository(EntidadVariables)

    const datosActualizar = new EntidadVariables({
      estado: entidadVariableDto.estado || undefined,
      datoRegistro: entidadVariableDto.datoRegistro || undefined,
      idEntidad: entidadVariableDto.idEntidad || undefined,
      idVariable: entidadVariableDto.idVariable || undefined,
      usuarioModificacion: usuarioAuditoria,
      esEliminado: entidadVariableDto.esEliminado || undefined,
    })
    return await repo.update(id, datosActualizar)
  }
}
