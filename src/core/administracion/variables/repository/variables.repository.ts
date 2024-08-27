import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { Variables } from '../entity/variables.entity'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { CrearVariablesDto } from '../dto/cear-variables.dto'
import { ActualizarVariablesDto } from '../dto/actualizar-variables.dto'

@Injectable()
export class VariablesRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Variables)
      .createQueryBuilder('variables')
      .innerJoin('variables.subsector', 'subsector')
      .innerJoin('variables.graficos', 'graficos')
      .select([
        'variables.id',
        'variables.nombre',
        'variables.nombreCorto',
        'variables.posicion',
        'subsector',
        'graficos',
        'variables.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Variables)
      .createQueryBuilder('variables')
      .innerJoin('variables.subsector', 'subsector')
      .innerJoin('variables.graficos', 'graficos')
      .select([
        'variables.id',
        'variables.nombre',
        'variables.nombreCorto',
        'variables.posicion',
        'subsector',
        'graficos',
        'variables.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('variables.nombre', sentido)
        break

      case 'nombreCorto':
        query.addOrderBy('variables.nombreCorto', sentido)
        break
      default:
        query.addOrderBy('variables.id', 'ASC')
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

  async listarVariablesPorIdSubSector(id: string) {
    return await this.dataSource
      .getRepository(Variables)
      .createQueryBuilder('variables')
      .select([
        'variables.id',
        'variables.nombre',
        'variables.nombreCorto',
        'variables.estado',
      ])
      .where({ estado: Status.ACTIVE, idSubsector: id, esEliminado: false })
      .getMany()
  }

  async buscarPorNombreVariables(nombre: string, transaction?: EntityManager) {
    const repo = transaction
      ? transaction.getRepository(Variables)
      : this.dataSource.getRepository(Variables)
    return await repo
      .createQueryBuilder('nombre')
      .where({ nombre: nombre })
      .getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(Variables)
      .createQueryBuilder('variables')
      .where({ id: id })
      .getOne()
  }

  async crear(
    variablesDto: CrearVariablesDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ): Promise<Variables> {
    const repository =
      transaction?.getRepository(Variables) ??
      this.dataSource.getRepository(Variables)

    const nuevaVariable = new Variables()
    nuevaVariable.nombre = variablesDto?.nombre
    nuevaVariable.nombreCorto = variablesDto?.nombreCorto
    nuevaVariable.posicion = variablesDto?.posicion
    nuevaVariable.idSubsector = variablesDto?.idSubSector
    nuevaVariable.idGrafico = variablesDto?.idGrafico
    nuevaVariable.idGraficoPdf = variablesDto?.idGraficoPdf
    nuevaVariable.esEliminado = variablesDto?.esEliminado || false
    nuevaVariable.usuarioCreacion = usuarioAuditoria

    return await repository.save(nuevaVariable)
  }

  async actualizar(
    id: string,
    variablesDto: ActualizarVariablesDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(Variables)
      : this.dataSource.getRepository(Variables)

    const datosActualizar = new Variables({
      estado: variablesDto.estado || undefined,
      nombre: variablesDto.nombre || undefined,
      nombreCorto: variablesDto.nombreCorto || undefined,
      posicion: variablesDto.posicion || undefined,
      usuarioModificacion: usuarioAuditoria,
      idSubsector: variablesDto.idSubSector || undefined,
      idGrafico: variablesDto.idGrafico || undefined,
      esEliminado: variablesDto.esEliminado || undefined,
    })
    return await repo.update(id, datosActualizar)
  }
}
