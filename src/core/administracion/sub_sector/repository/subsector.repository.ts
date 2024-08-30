import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { SubSector, VistasVisualizadas } from '../entity/sub_sector.entity'
import { CrearSubSectorDto } from '../dto/crear-subsector.dto'
import { ActualizarSubSectorDto } from '../dto/actualizar-subsector.dto'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class SubSectorRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .innerJoin('subsector.sector', 'sector')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.nombreCorto',
        'subsector.codigoSubSector',
        'subsector.icono',
        'subsector.vistasVisualizadas',
        'subsector.idSector',
        'subsector.idSector',
        'subsector.estado',
        'sector',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .innerJoin('subsector.sector', 'sector')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.nombreCorto',
        'subsector.codigoSubSector',
        'subsector.icono',
        'subsector.vistasVisualizadas',
        'subsector.idSector',
        'subsector.idSector',
        'subsector.estado',
        'sector',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('subsector.nombre', sentido)
        break

      case 'nombreCorto':
        query.addOrderBy('subsector.nombreCorto', sentido)
        break
      default:
        query.addOrderBy('subsector.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('subsector.nombre ilike :filtro', {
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

  async buscarPorNombreSubSector(nombre: string, transaction?: EntityManager) {
    const repo = transaction
      ? transaction.getRepository(SubSector)
      : this.dataSource.getRepository(SubSector)
    return await repo
      .createQueryBuilder('nombre')
      .where({ nombre: nombre })
      .getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .where({ id: id })
      .getOne()
  }

  async buscarPorCodigoSubSector(codigoSubSector: string) {
    return await this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .where({ codigoSubSector: codigoSubSector })
      .getOne()
  }

  async buscarPorCodigoSubSectorDiferenteId(
    codigoSubSector: string,
    id: string
  ) {
    return await this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .where('subsector.codigoSubSector = :codigoSubSector', {
        codigoSubSector,
      })
      .andWhere('subsector.id != :id', { id })
      .getOne()
  }

  async listarPorIdSector(id: string) {
    return await this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .innerJoin('subsector.sector', 'sector')
      .leftJoin('subsector.variables', 'variables')
      .leftJoin('variables.graficos', 'graficos')
      .leftJoin('variables.graficoPdf', 'graficoPdf')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.nombreCorto',
        'subsector.codigoSubSector',
        'subsector.icono',
        'subsector.vistasVisualizadas',
        'subsector.idSector',
        'subsector.estado',
        'sector',
        'variables',
        'graficos',
        'graficoPdf',
      ])
      .where({ estado: Status.ACTIVE, idSector: id, esEliminado: false })
      //.andWhere('variables.esEliminado = :esEliminado', { esEliminado: false })
      .getMany()
  }

  async listarSubSectorVariablesItemPorIdSector(id: string) {
    return await this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .innerJoin('subsector.sector', 'sector')
      .leftJoin('subsector.variables', 'variables')
      .leftJoin('variables.items', 'items')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.nombreCorto',
        'subsector.icono',
        'subsector.vistasVisualizadas',
        'subsector.idSector',
        'subsector.estado',
        'sector',
        'variables',
        'items',
      ])
      .where({ estado: Status.ACTIVE, idSector: id, esEliminado: false })
      //.andWhere('variables.esEliminado = :esEliminado', { esEliminado: false })
      .getMany()
  }

  async listarSubSectorPorIdSector(id: string) {
    return await this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.nombreCorto',
        'subsector.icono',
        'subsector.vistasVisualizadas',
        'subsector.idSector',
        'subsector.estado',
      ])
      .where({ estado: Status.ACTIVE, idSector: id, esEliminado: false })
      .getMany()
  }

  async listarTodosIdSector(
    id: string,
    paginacionQueryDto: PaginacionQueryDto
  ) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subsector')
      .innerJoin('subsector.sector', 'sector')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.nombreCorto',
        'subsector.codigoSubSector',
        'subsector.icono',
        'subsector.vistasVisualizadas',
        'subsector.idSector',
        'subsector.idSector',
        'subsector.estado',
        'sector',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('subsector.nombre', sentido)
        break

      case 'nombreCorto':
        query.addOrderBy('subsector.nombreCorto', sentido)
        break
      default:
        query.addOrderBy('subsector.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('subsector.nombre ilike :filtro', {
            filtro: `%${filtro}%`,
          })
        })
      )
    }

    query.andWhere(
      new Brackets((qb) => {
        qb.orWhere({ esEliminado: false, idSector: id })
      })
    )
    return await query.getManyAndCount()
  }

  async crear(
    subsectorDto: CrearSubSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const vistasVisualizadas: VistasVisualizadas = {
      datosGenerales: subsectorDto.vistasVisualizadas.datosGenerales,
      datosSectoriales: subsectorDto.vistasVisualizadas.datosSectoriales,
      comparativaGGAA: subsectorDto.vistasVisualizadas.comparativaGGAA,
      cruceDeVariables: subsectorDto.vistasVisualizadas.cruceDeVariables,
      georeferenciaDeVariables:
        subsectorDto.vistasVisualizadas.georeferenciaDeVariables,
    }

    return await (
      transaction?.getRepository(SubSector) ??
      this.dataSource.getRepository(SubSector)
    ).save(
      new SubSector({
        nombre: subsectorDto?.nombre,
        nombreCorto: subsectorDto?.nombreCorto,
        codigoSubSector: subsectorDto.codigoSubSector,
        icono: subsectorDto?.icono,
        //tipoDatoGeneral:subsectorDto.tipoDatoGeneral,
        vistasVisualizadas: vistasVisualizadas,
        idSector: subsectorDto?.idSector,
        esEliminado: false,
        usuarioCreacion: usuarioAuditoria,
      })
    )
  }

  async actualizar(
    id: string,
    subsectorDto: ActualizarSubSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(SubSector)
      : this.dataSource.getRepository(SubSector)

    const datosActualizar = new SubSector({
      estado: subsectorDto.estado || undefined,
      nombre: subsectorDto.nombre || undefined,
      nombreCorto: subsectorDto.nombreCorto || undefined,
      codigoSubSector: subsectorDto.codigoSubSector,
      icono: subsectorDto.icono || undefined,
      //tipoDatoGeneral:subsectorDto.tipoDatoGeneral,
      vistasVisualizadas: subsectorDto.vistasVisualizadas,
      idSector: subsectorDto.idSector || undefined,
      usuarioModificacion: usuarioAuditoria,
      esEliminado: subsectorDto.esEliminado || undefined,
    })
    return await repo.update(id, datosActualizar)
  }
}
