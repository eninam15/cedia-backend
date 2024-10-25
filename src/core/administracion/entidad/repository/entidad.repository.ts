import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { Entidad } from '../entity/entidad.entity'
import { CrearEntidadDto } from '../dto/entidad.dto'
import { ActualizarEntidadDto } from '../dto/actualizar-entidad.dto'

import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

@Injectable()
export class EntidadRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      .leftJoin('entidad.categoria', 'categoria')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.coordenadasGeograficas',
        'entidad.nombreGam',
        'entidad.nombre',
        'categoria',
        'nivelGobierno',
        // 'tipoEntidad',
        'entidad.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto

    const query = this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      .leftJoin('entidad.categoria', 'categoria')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.coordenadasGeograficas',
        'entidad.nombreGam',
        'entidad.nombre',
        'entidad.idCategoria',
        'categoria.id',
        'categoria.nombre',
        'nivelGobierno.id',
        'nivelGobierno.nombre',
        'entidad.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'codigoEntidad':
        query.addOrderBy('entidad.codigoEntidad', sentido)
        break
      case 'nombre':
        query.addOrderBy('entidad.nombre', sentido)
        break
      case 'codigo':
        query.addOrderBy('entidad.codigo', sentido)
        break
      case 'nivelGobierno':
        query.addOrderBy('nivelGobierno.nombre', sentido)
        break
      case 'categoria':
        query.addOrderBy('categoria.nombre', sentido)
        break
      default:
        query.addOrderBy('entidad.codigoEntidad', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('entidad.nombre ILIKE :filtro', { filtro: `%${filtro}%` })
            .orWhere('entidad.codigoEntidad ILIKE :filtro', {
              filtro: `%${filtro}%`,
            })
            .orWhere('categoria.nombre ILIKE :filtro', {
              filtro: `%${filtro}%`,
            })
        })
      )
    }

    query.andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })

    return await query.getManyAndCount()
  }

  async listarTodosDescendente(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      .leftJoin('entidad.categoria', 'categoria')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.coordenadasGeograficas',
        'entidad.nombreGam',
        'entidad.nombre',
        'entidad.idCategoria',
        'categoria',
        'nivelGobierno',
        'entidad.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('entidad.nombre', sentido)
        break

      case 'codigo':
        query.addOrderBy('entidad.codigo', sentido)
        break
      default:
        query.addOrderBy('entidad.id', 'DESC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('entidad.nombre ilike :filtro', { filtro: `%${filtro}%` })
          qb.orWhere('entidad.codigoEntidad ilike :filtro', {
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

  async listarDepartamentos() {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.nombre',
        'entidad.estado',
      ])
      .where({ idNivelGobierno: '1' })
      .getMany()
  }

  async obtenerCantidadEntidadActivas(): Promise<number> {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .where('entidad.estado = :estado', { estado: Status.ACTIVE })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })
      .getCount()
  }

  async buscarPorNombreEntidad(nombre: string, transaction?: EntityManager) {
    const repo = transaction
      ? transaction.getRepository(Entidad)
      : this.dataSource.getRepository(Entidad)
    return await repo
      .createQueryBuilder('nombre')
      .where({ nombre: nombre })
      .getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .where({ id: id })
      .getOne()
  }

  async buscarPorCodigoEntidad(codigoEntidad: string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .where({ codigoEntidad: codigoEntidad })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })
      .getOne()
  }
  async buscarPorCodigoEntidadDiferenteID(codigoEntidad: string, id: string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .where('entidad.codigoEntidad = :codigoEntidad', { codigoEntidad })
      .andWhere('entidad.id != :id', { id })
      .getOne()
  }

  async crear(
    entidadDto: CrearEntidadDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (
      transaction?.getRepository(Entidad) ??
      this.dataSource.getRepository(Entidad)
    ).save(
      new Entidad({
        codigoEntidad: entidadDto?.codigoEntidad,
        codigoDepartamento: entidadDto?.codigoDepartamento,
        nombre: entidadDto?.nombre,
        coordenadasGeograficas: entidadDto?.coordenadasGeograficas,
        nombreGam: entidadDto?.nombreGam,
        idCategoria: entidadDto.idCategoria ? entidadDto.idCategoria : null,
        idNivelGobierno: entidadDto?.idNivelGobierno,
        esEliminado: false,
        usuarioCreacion: usuarioAuditoria,
      })
    )
  }

  async actualizar(
    id: string,
    entidadDto: ActualizarEntidadDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(Entidad)
      : this.dataSource.getRepository(Entidad)

    const datosActualizar = new Entidad({
      estado: entidadDto.estado || undefined,
      codigoEntidad: entidadDto.codigoEntidad || undefined,
      codigoDepartamento: entidadDto.codigoDepartamento || undefined,
      nombre: entidadDto.nombre || undefined,
      nombreGam: entidadDto.nombreGam || undefined,
      coordenadasGeograficas: entidadDto.coordenadasGeograficas,
      usuarioModificacion: usuarioAuditoria,
      idCategoria: entidadDto.idCategoria ? entidadDto.idCategoria : null,
      idNivelGobierno: entidadDto.idNivelGobierno || undefined,
      esEliminado: entidadDto.esEliminado || undefined,
    })
    return await repo.update(id, datosActualizar)
  }

  async listarEntidadesMapa() {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      .leftJoin('entidad.categoria', 'categoria')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.nombre',
        'entidad.nombreGam',
        'nivelGobierno.id',
        'nivelGobierno.nombreCorto',

        'categoria.id',
        'categoria.nombre',
      ])

      .where({ estado: Status.ACTIVE })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })
      .orderBy('categoria.nombre', 'ASC')
      .addOrderBy('entidad.codigoEntidad', 'ASC')
      .getMany()
  }

  async listarTodosCodigoEntidad() {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select(['entidad.id', 'entidad.codigoEntidad'])
      .where({ estado: Status.ACTIVE })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })
      .getMany()
  }

  async listarCodigoEntidadDeArray(arrayEntidad: string[]) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select(['entidad.id', 'entidad.codigoEntidad', 'entidad.nombre'])
      .where({ estado: Status.ACTIVE })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('entidad.codigoEntidad IN (:...arrayEntidad)', { arrayEntidad })
      .getMany()
  }

  async listarEntidadNivelGobierno(nivelGobierno: string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      .leftJoin('entidad.categoria', 'categoria')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.coordenadasGeograficas',
        'entidad.nombreGam',
        'entidad.nombre',
        'categoria',
        'nivelGobierno',

        'entidad.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('nivelGobierno.nombreCorto = :nivelGobierno', {
        nivelGobierno,
      })
      .getMany()
  }

  async obtnerEntidadPorCodigoEntidad(codigoEntidad: string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
      ])
      .where({ estado: Status.ACTIVE })
      .andWhere('entidad.codigoEntidad = :codigoEntidad', {
        codigoEntidad,
      })
      .getOne()
  }

  async obtnerPorCodigoEntidades(codigosEntidad: string[]) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
      ])
      .where({ estado: Status.ACTIVE })
      .andWhere('entidad.codigoEntidad IN (:...codigosEntidad)', {
        codigosEntidad,
      })
      .getMany()
  }
}
