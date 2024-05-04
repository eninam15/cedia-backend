import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { SubSector } from '../entity/sub_sector.entity'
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
      .innerJoin('subsector.grafico', 'grafico')
      //.innerJoin('entidad.tipoEntidad', 'tipoEntidad')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.nombreCorto',
        'subsector.icono',
        'subsector.idSector',
        'subsector.idSector',
        'subsector.estado',
        'sector',
        'grafico',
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
      .innerJoin('subsector.grafico', 'grafico')
      .select([
        'subsector.id',
        'subsector.nombre',
        'subsector.nombreCorto',
        'subsector.icono',
        'subsector.idSector',
        'subsector.idSector',
        'subsector.estado',
        'sector',
        'grafico',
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
          qb.orWhere('subsector.nombre ilike :filtro', { filtro: `%${filtro}%` })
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

  
  async crear(
    subsectorDto: CrearSubSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (
      transaction?.getRepository(SubSector) ??
      this.dataSource.getRepository(SubSector)
    ).save(
      new SubSector({
        nombre: subsectorDto?.nombre,
        nombreCorto: subsectorDto?.nombreCorto,
        icono: subsectorDto?.icono,
        idSector: subsectorDto?.idSector,
        idGrafico: subsectorDto?.idGrafico,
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
      icono: subsectorDto.icono || undefined,
      idSector: subsectorDto.idSector || undefined,
      idGrafico: subsectorDto.idGrafico || undefined,
      usuarioModificacion: usuarioAuditoria,
      esEliminado: subsectorDto.esEliminado || undefined,
    })
    return await repo.update(id, datosActualizar)
  }

  
}
