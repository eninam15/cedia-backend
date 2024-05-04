import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
//import { Entidad } from '../entity/entidad.entity'
import { Grafico } from '../entity/grafico.entity'
//import { CrearEntidadDto } from '../dto/entidad.dto'
//import { ActualizarEntidadDto } from '../dto/actualizar-entidad.dto'

import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'

import { SubSector } from '../../sub_sector/entity/sub_sector.entity'
import { TipoSector } from '../../sector/constant'

@Injectable()
export class GraficoRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Grafico)
      .createQueryBuilder('grafico')
      //.innerJoin('entidad.categoria', 'categoria')
      //.innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      //.innerJoin('entidad.tipoEntidad', 'tipoEntidad')
      .select([
        'grafico.id',
        'grafico.titulo',
        'grafico.colorFondoTitulo',
        'grafico.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Grafico)
      .createQueryBuilder('grafico')
      //.innerJoin('entidad.categoria', 'categoria')
      //.innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      //   .innerJoin('entidad.tipoEntidad', 'tipoEntidad')
      .select([
        'grafico.id',
        'grafico.titulo',
        'grafico.colorFondoTitulo',
        'grafico.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'titulo':
        query.addOrderBy('grafico.titulo', sentido)
        break

      /*case 'codigo':
        query.addOrderBy('grafico.codigo', sentido)
        break*/
      default:
        query.addOrderBy('grafico.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('grafico.titulo ilike :filtro', { filtro: `%${filtro}%` })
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

 
 /* async buscarPorNombreEntidad(nombre: string, transaction?: EntityManager) {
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

  async datosGenerales(codigoEntidad: string) {
    return await this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subSector')
      .innerJoin('subSector.sector', 'sector')
      .innerJoin('subSector.variables', 'variables')
      .innerJoin('variables.datosVariables', 'datosVariables')
      .innerJoin('datosVariables.entidad', 'entidad')
      .select([
        'subSector.id',
        'subSector.nombre',
        'subSector.icono',

        'variables.id',
        'variables.nombre',
        'variables.unidadMedida',
        'variables.nombreCorto',
        'variables.color',
        'variables.icono',
        'variables.tipoVariable',
        'variables.posicion',

        'datosVariables.id',
        'datosVariables.valor',
      ])
      .where('entidad.codigoEntidad = :codigoEntidad', { codigoEntidad })
      .andWhere('sector.tipoSector = :tipoSector', {
        tipoSector: TipoSector.GENERAL,
      })
      .getMany()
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
  }*/
}
