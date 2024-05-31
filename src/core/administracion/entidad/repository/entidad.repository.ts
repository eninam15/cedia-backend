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
      .innerJoin('entidad.categoria', 'categoria')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      //.innerJoin('entidad.tipoEntidad', 'tipoEntidad')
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
      .innerJoin('entidad.categoria', 'categoria')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      //   .innerJoin('entidad.tipoEntidad', 'tipoEntidad')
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
        //   'tipoEntidad',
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
        query.addOrderBy('entidad.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('entidad.nombre ilike :filtro', { filtro: `%${filtro}%` })
          qb.orWhere('entidad.codigoEntidad ilike :filtro', { filtro: `%${filtro}%` })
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

  async listarTodosDescendente(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.categoria', 'categoria')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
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
          qb.orWhere('entidad.codigoEntidad ilike :filtro', { filtro: `%${filtro}%` })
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
      .getCount();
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
      .getOne()
  }
  async buscarPorCodigoEntidadDiferenteID(codigoEntidad: string, id : string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .where('entidad.codigoEntidad = :codigoEntidad', { codigoEntidad })
      .andWhere('entidad.id != :id', { id })
      .getOne()
  }

  /*async crear(entidadDto: CrearEntidadDto, usuarioAuditoria: string) {

    const entidad = new Entidad()
    entidad.codigoEntidad = entidadDto.codigoEntidad?
    entidad.codigoDepartamento = entidadDto.codigoDepartamento?
    entidad.nombre = entidadDto.nombre?
    entidad.coordenadasGeograficas = entidadDto.coordenadasGeografica?
    entidad.nombreGam = entidadDto.nombreGam?
    entidad.idCategoria = entidadDto.idCategoria?
    entidad.idNivelGobierno = entidadDto.idNivelGobierno?
    entidad.idTipoEntidad = entidadDto.idTipoEntidad?

   

    return await this.dataSource.getRepository(Entidad).save(entidad)
  }*/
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
        idCategoria: entidadDto?.idCategoria,
        idNivelGobierno: entidadDto?.idNivelGobierno,
        esEliminado: false,
        usuarioCreacion: usuarioAuditoria,
        /*
        nombres: personaDto?.nombres,
        primerApellido: personaDto?.primerApellido,
        segundoApellido: personaDto?.segundoApellido,
        nroDocumento: personaDto?.nroDocumento,
        fechaNacimiento: personaDto?.fechaNacimiento,
        tipoDocumento: personaDto.tipoDocumento,
        telefono: personaDto?.telefono,
        usuarioCreacion: usuarioAuditoria,
        uuidCiudadano: personaDto.uuidCiudadano,*/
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
      idCategoria: entidadDto.idCategoria || undefined,
      idNivelGobierno: entidadDto.idNivelGobierno || undefined,
      esEliminado: entidadDto.esEliminado || undefined,
    })
    return await repo.update(id, datosActualizar)
  }

  async listarEntidadesMapa() {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.categoria', 'categoria')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.nombre',
        'nivelGobierno.id',
        'nivelGobierno.nombreCorto',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodosCodigoEntidad() {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select([
        'entidad.id',
        'entidad.codigoEntidad'
      ])
      .where({ estado: Status.ACTIVE })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })
      .getMany()
  }

  async listarCodigoEntidadDeArray(arrayEntidad: string[]) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .select(['entidad.id', 
               'entidad.codigoEntidad',
               'entidad.nombre'])
      .where({ estado: Status.ACTIVE })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('entidad.codigoEntidad IN (:...arrayEntidad)', { arrayEntidad })
      .getMany();
  }

  async listarEntidadNivelGobierno(nivelGobierno: string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.categoria', 'categoria')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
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
}
