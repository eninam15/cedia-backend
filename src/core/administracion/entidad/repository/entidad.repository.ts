import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { Entidad } from '../entity/entidad.entity'
import { CrearEntidadDto } from '../dto/entidad.dto'
import { ActualizarEntidadDto } from '../dto/actualizar-entidad.dto'
//import { CrearCategoriaEntidadDto } from '../dto/crear-categoria-entidad.dto'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { TipoSector } from '../constant'
import { Sector } from '../../sector/entity/sector.entity'
import { SubSector } from '../../sub_sector/entity/sub_sector.entity'

@Injectable()
export class EntidadRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.categoria', 'categoria')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      .innerJoin('entidad.tipoEntidad', 'tipoEntidad')
      .select([
        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.coordenadasGeograficas',
        'entidad.nombreGam',
        'entidad.nombre',
        'categoria',
        'nivelGobierno',
        'tipoEntidad',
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
      .innerJoin('entidad.tipoEntidad', 'tipoEntidad')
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
        'tipoEntidad',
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
        })
      )
    }
    return await query.getManyAndCount()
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
        idTipoEntidad: entidadDto?.idTipoEntidad,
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
      idTipoEntidad: entidadDto.idTipoEntidad || undefined,
    })
    return await repo.update(id, datosActualizar)
  }

  async datosGenerales(codigoEntidad: string) {
    return await this.dataSource
      .getRepository(Entidad)
      .createQueryBuilder('entidad')
      .innerJoin('entidad.datosVariables', 'datosVariables')
      .innerJoin('datosVariables.variable', 'variable')
      .innerJoin('variable.subsector', 'subSector')
      .innerJoin('subSector.sector', 'sector')
      .select([
        'entidad.codigoEntidad',
        'entidad.nombre',

        'datosVariables.id',
        'datosVariables.valor',

        'variable.id',
        'variable.nombre',
        'variable.unidadMedida',
        'variable.nombreCorto',
        'variable.color',
        'variable.icono',
        'variable.tipoVariable',
        'variable.posicion',

        'subSector.id',
        'subSector.nombre',
        'subSector.nombreCorto',
        'subSector.icono',

        'sector.id',
        'sector.codigoSector',
        'sector.nombre',
        'sector.nombreCorto',
        'sector.tipoSector',
      ])
      .where('entidad.codigoEntidad = :codigoEntidad', { codigoEntidad })
      .andWhere('sector.tipoSector = :tipoSector', {
        tipoSector: TipoSector.GENERAL,
      })
      .getMany()
  }
}
