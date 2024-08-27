import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'

import { Sector } from '../entity/sector.entity'

import { CrearSectorDto } from '../dto/crear-sector.dto'

import { ActualizarSectorDto } from '../dto/actualizar-sector.dto'
//import { CrearCategoriaEntidadDto } from '../dto/crear-categoria-entidad.dto'
import { PaginacionQueryDto } from '@/common/dto/paginacion-query.dto'
import { SubSector } from '../../sub_sector/entity/sub_sector.entity'
import { Nivel_Gobierno } from '../../nivel_gobierno/entity/nivel_gobierno.entity'

@Injectable()
export class SectorRepository {
  constructor(private dataSource: DataSource) {}

  async listar() {
    return await this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .select([
        'sector.id',
        'sector.codigoSector',
        'sector.nombre',
        'sector.nombreCorto',
        'sector.colorPrimario',
        'sector.fechaInicio',
        'sector.fechaFin',
        'sector.colorSecundario',
        'sector.estado',
      ])
      .where({ estado: Status.ACTIVE })
      .andWhere('sector.esEliminado = :esEliminado', { esEliminado: false })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .select([
        'sector.id',
        'sector.codigoSector',
        'sector.nombre',
        'sector.nombreCorto',
        'sector.colorPrimario',
        'sector.fechaInicio',
        'sector.fechaFin',
        'sector.colorSecundario',
        'sector.estado',
      ])
      .take(limite)
      .skip(saltar)

    switch (orden) {
      case 'nombre':
        query.addOrderBy('sector.nombre', sentido)
        break

      case 'codigoSector':
        query.addOrderBy('sector.codigoSector', sentido)
        break
      default:
        query.addOrderBy('sector.id', 'ASC')
    }

    if (filtro) {
      query.andWhere(
        new Brackets((qb) => {
          qb.orWhere('sector.nombre ilike :filtro', { filtro: `%${filtro}%` })
          qb.orWhere('sector.codigoSector ilike :filtro', {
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

  async buscarPorNombreSector(nombre: string, transaction?: EntityManager) {
    const repo = transaction
      ? transaction.getRepository(Sector)
      : this.dataSource.getRepository(Sector)
    return await repo
      .createQueryBuilder('nombre')
      .where({ nombre: nombre })
      .getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .where({ id: id })
      .getOne()
  }

  async buscarPorCodigoSector(codigoSector: string) {
    return await this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .where({ codigoSector: codigoSector })
      .getOne()
  }
  async buscarPorCodigoSectorDiferenteID(codigoSector: string, id: string) {
    return await this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .where('sector.codigoSector = :codigoSector', { codigoSector })
      .andWhere('sector.id != :id', { id })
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
    sectorDto: CrearSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (
      transaction?.getRepository(Sector) ??
      this.dataSource.getRepository(Sector)
    ).save(
      new Sector({
        codigoSector: sectorDto?.codigoSector,
        nombre: sectorDto?.nombre,
        nombreCorto: sectorDto?.nombreCorto,
        colorPrimario: sectorDto?.colorPrimario,
        colorSecundario: sectorDto?.colorSecundario,
        esEliminado: false,
        fechaInicio: sectorDto?.fechaInicio,
        fechaFin: sectorDto?.fechaFin,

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
    sectorDto: ActualizarSectorDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(Sector)
      : this.dataSource.getRepository(Sector)

    const datosActualizar = new Sector({
      estado: sectorDto.estado || undefined,
      codigoSector: sectorDto.codigoSector || undefined,
      nombre: sectorDto.nombre || undefined,
      nombreCorto: sectorDto.nombreCorto || undefined,
      colorPrimario: sectorDto.colorPrimario,
      usuarioModificacion: usuarioAuditoria,
      fechaInicio: sectorDto.fechaInicio || undefined,
      fechaFin: sectorDto.fechaFin || undefined,
      colorSecundario: sectorDto.colorSecundario || undefined,
      esEliminado: sectorDto.esEliminado || undefined,
    })
    return await repo.update(id, datosActualizar)
  }

  async listarSector() {
    return await this.dataSource
      .getRepository(Sector)
      .createQueryBuilder('sector')
      .select([
        'sector.id',
        'sector.codigoSector',
        'sector.nombre',
        'sector.nombreCorto',
        // 'sector.tipoSector',
      ])
      .where({ estado: Status.ACTIVE })
      .where('sector.esEliminado = :esEliminado', { esEliminado: false })

      .getMany()
  }

  async datosGenerales(
    codigoEntidad?: string,
    codigoEntidad2?: string,
    tipoSector?: string,
    tipoSector2?: string,
    vista?: string
  ) {
    let queryBuilder = this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subSector')
      .innerJoin('subSector.sector', 'sector')
      .innerJoin('subSector.variables', 'variables')
      .innerJoin('variables.items', 'items')
      .innerJoin('variables.graficos', 'graficos')
      .innerJoin('graficos.tipoGrafico', 'tipoGrafico')
      .innerJoin('variables.entidadVariables', 'entidadVariables')
      .innerJoin('entidadVariables.entidad', 'entidad')
      .leftJoin('variables.graficoPdf', 'graficoPdf')
      .leftJoin('graficoPdf.tipoGrafico', 'tipoGraficoPdf')
      .select([
        'subSector.id',
        'subSector.nombre',
        'subSector.icono',
        'subSector.vistasVisualizadas',

        'sector.nombre',
        'sector.nombreCorto',
        'sector.colorPrimario',
        'sector.colorSecundario',

        'variables.id',
        'variables.nombre',
        'variables.nombreCorto',
        'variables.posicion',

        'items.id',
        'items.nombre',
        'items.nombreCorto',
        'items.color',
        'items.icono',
        'items.esAgrupador',

        'graficos.id',
        'graficos.titulo',
        'graficos.ancho',

        'tipoGrafico.id',
        'tipoGrafico.descripcion',

        'graficoPdf.id',
        'graficoPdf.titulo',
        'graficoPdf.ancho',

        'tipoGraficoPdf.id',
        'tipoGraficoPdf.descripcion',

        'entidadVariables.id',
        'entidadVariables.datoRegistro',

        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.nombre',
        'entidad.nombreGam',
      ])
      .where('subSector.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('sector.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('variables.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('items.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('graficos.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })

    if (vista) {
      queryBuilder = queryBuilder.andWhere(
        `subSector.vistasVisualizadas ->> :vista = 'true'`,
        { vista }
      )
    }

    // Condición de filtro por código de entidad
    if (codigoEntidad || codigoEntidad2) {
      queryBuilder = queryBuilder.andWhere(
        `entidad.codigoEntidad IN (:...codigoEntidad)`,
        { codigoEntidad: [codigoEntidad, codigoEntidad2].filter(Boolean) }
      )
    }

    // Condición de filtro por tipo de sector
    if (tipoSector || tipoSector2) {
      queryBuilder = queryBuilder.andWhere(`sector.id IN (:...tipoSector)`, {
        tipoSector: [tipoSector, tipoSector2].filter(Boolean),
      })
    }

    queryBuilder = queryBuilder.orderBy('variables.id', 'ASC')
    return await queryBuilder.getMany()
  }

  async georeferenciaVariable(tipoGobierno: string, tipoSector: string) {
    const queryBuilder = this.dataSource
      .getRepository(Nivel_Gobierno)
      .createQueryBuilder('nivelGobierno')
      .innerJoin('nivelGobierno.entidades', 'entidad')
      .innerJoin('entidad.entidadVariables', 'entidadVariables')
      .innerJoin('entidadVariables.variables', 'variables')
      .innerJoin('variables.items', 'items')
      .innerJoin('variables.subsector', 'subsector')
      .innerJoin('subsector.sector', 'sector')
      .select([
        'nivelGobierno.id',
        'nivelGobierno.nombre',
        'nivelGobierno.nombreCorto',

        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.nombre',

        'entidadVariables.id',
        'entidadVariables.datoRegistro',

        'variables.id',
        'variables.nombre',

        'items.id',
        'items.nombre',
        'items.color',
        'items.icono',
        'items.esAgrupador',

        'subsector.id',
        'subsector.nombre',

        'sector.id',
        'sector.nombre',
      ])

      .where('nivelGobierno.nombreCorto = :tipoGobierno', { tipoGobierno })
      .andWhere('sector.id = :tipoSector', { tipoSector })

    return await queryBuilder.getMany()
  }

  /* reporte general */
  async reporteGeneralel(idFicha: string) {
    const queryBuilder = this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subSector')
      .innerJoin('subSector.sector', 'sector')
      .innerJoin('subSector.variables', 'variables')
      .innerJoin('variables.items', 'items')
      .innerJoin('variables.graficos', 'graficos')
      .innerJoin('graficos.tipoGrafico', 'tipoGrafico')
      .innerJoin('variables.entidadVariables', 'entidadVariables')
      .innerJoin('entidadVariables.entidad', 'entidad')
      .select([
        'subSector.id',
        'subSector.nombre',
        'subSector.icono',
        'subSector.vistasVisualizadas',

        'sector.nombre',
        'sector.nombreCorto',
        'sector.colorPrimario',
        'sector.colorSecundario',

        'variables.id',
        'variables.nombre',
        'variables.nombreCorto',
        'variables.posicion',

        'items.id',
        'items.nombre',
        'items.color',
        'items.icono',
        'items.esAgrupador',

        'graficos.id',
        'graficos.titulo',
        'graficos.ancho',

        'tipoGrafico.id',
        'tipoGrafico.descripcion',

        'entidadVariables.id',
        'entidadVariables.datoRegistro',

        'entidad.id',
        'entidad.nombre',
      ])
      .where('sector.id = :idFicha', { idFicha })
    return await queryBuilder.getMany()
  }

  async comparativa(
    nivelGobierno?: string,
    tipoSector?: string,
    vista?: string
  ) {
    let queryBuilder = this.dataSource
      .getRepository(SubSector)
      .createQueryBuilder('subSector')
      .innerJoin('subSector.sector', 'sector')
      .innerJoin('subSector.variables', 'variables')
      .innerJoin('variables.items', 'items')
      .innerJoin('variables.graficos', 'graficos')
      .innerJoin('graficos.tipoGrafico', 'tipoGrafico')
      .innerJoin('variables.entidadVariables', 'entidadVariables')
      .innerJoin('entidadVariables.entidad', 'entidad')
      .leftJoin('variables.graficoPdf', 'graficoPdf')
      .leftJoin('graficoPdf.tipoGrafico', 'tipoGraficoPdf')
      .innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      .leftJoin('entidad.categoria', 'categoria')
      .select([
        'subSector.id',
        'subSector.nombre',
        'subSector.icono',
        'subSector.vistasVisualizadas',

        'sector.nombre',
        'sector.nombreCorto',
        'sector.colorPrimario',
        'sector.colorSecundario',

        'variables.id',
        'variables.nombre',
        'variables.nombreCorto',
        'variables.posicion',

        'items.id',
        'items.nombre',
        'items.nombreCorto',
        'items.color',
        'items.icono',
        'items.esAgrupador',

        'graficos.id',
        'graficos.titulo',
        'graficos.ancho',

        'tipoGrafico.id',
        'tipoGrafico.descripcion',

        'graficoPdf.id',
        'graficoPdf.titulo',
        'graficoPdf.ancho',

        'tipoGraficoPdf.id',
        'tipoGraficoPdf.descripcion',

        'entidadVariables.id',
        'entidadVariables.datoRegistro',

        'entidad.id',
        'entidad.codigoEntidad',
        'entidad.codigoDepartamento',
        'entidad.nombre',
        'entidad.nombreGam',

        'categoria.id',
        'categoria.nombre',
      ])

      .where('subSector.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('sector.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('variables.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('items.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('graficos.esEliminado = :esEliminado', { esEliminado: false })
      .andWhere('entidad.esEliminado = :esEliminado', { esEliminado: false })

    if (vista) {
      queryBuilder = queryBuilder.andWhere(
        `subSector.vistasVisualizadas ->> :vista = 'true'`,
        { vista }
      )
    }
    if (tipoSector) {
      queryBuilder = queryBuilder.andWhere(`sector.id IN (:...tipoSector)`, {
        tipoSector: [tipoSector].filter(Boolean),
      })
    }
    if (nivelGobierno) {
      queryBuilder = queryBuilder.andWhere(
        `nivelGobierno.nombreCorto = :nivelGobierno`,
        {
          nivelGobierno,
        }
      )
    }
    queryBuilder = queryBuilder.orderBy('variables.id', 'ASC')
    return await queryBuilder.getMany()
  }
}
