import { Brackets, DataSource, EntityManager } from 'typeorm'
import { Status } from '@/common/constants'
import { Injectable } from '@nestjs/common'
import { Grafico } from '../entity/grafico.entity'
import { CrearGraficoDto } from '../dto/crear-grafico.dto'
import { ActualizarGraficoDto } from '../dto/actualizar-grafico.dto'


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
      .innerJoin('grafico.tipoGrafico', 'tipoGrafico')
      //.innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      //.innerJoin('entidad.tipoEntidad', 'tipoEntidad')
      .select([
        'grafico.id',
        'grafico.titulo',
        'grafico.colorFondoTitulo',
        'grafico.ancho',
        'grafico.estado',
        'grafico.esEliminado',
        'tipoGrafico',
      ])
      .where({ estado: Status.ACTIVE })
      .getMany()
  }

  async listarTodos(paginacionQueryDto: PaginacionQueryDto) {
    const { limite, saltar, filtro, orden, sentido } = paginacionQueryDto
    const query = this.dataSource
      .getRepository(Grafico)
      .createQueryBuilder('grafico')
      .innerJoin('grafico.tipografico', 'tipografico')
      //.innerJoin('entidad.nivelGobierno', 'nivelGobierno')
      //   .innerJoin('entidad.tipoEntidad', 'tipoEntidad')
      .select([
        'grafico.id',
        'grafico.titulo',
        'grafico.ancho',
        'grafico.colorFondoTitulo',
        'grafico.estado',
        'tipografico',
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

 
  async buscarPorTituloGrafico(titulo: string, transaction?: EntityManager) {
    const repo = transaction
      ? transaction.getRepository(Grafico)
      : this.dataSource.getRepository(Grafico)
    return await repo
      .createQueryBuilder('titulo')
      .where({ titulo: titulo })
      .getOne()
  }

  async buscarPorId(id: string) {
    return await this.dataSource
      .getRepository(Grafico)
      .createQueryBuilder('grafico')
      .where({ id: id })
      .getOne()
  }

  async crear(
    graficoDto: CrearGraficoDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    return await (
      transaction?.getRepository(Grafico) ??
      this.dataSource.getRepository(Grafico)
    ).save(
      new Grafico({
        titulo: graficoDto?.titulo,
        colorFondoTitulo: graficoDto?.colorFondoTitulo,
        ancho:graficoDto.ancho,
        idTipoGrafico: graficoDto?.idTipoGrafico,
        esEliminado: false,
        usuarioCreacion: usuarioAuditoria,
      })
    )
  }

  async actualizar(
    id: string,
    graficoDto: ActualizarGraficoDto,
    usuarioAuditoria: string,
    transaction?: EntityManager
  ) {
    const repo = transaction
      ? transaction.getRepository(Grafico)
      : this.dataSource.getRepository(Grafico)

    const datosActualizar = new Grafico({
      estado: graficoDto.estado || undefined,
      titulo: graficoDto.titulo || undefined,
      colorFondoTitulo: graficoDto.colorFondoTitulo || undefined,
      ancho:graficoDto.ancho || undefined,
      idTipoGrafico: graficoDto.idTipoGrafico || undefined,
      esEliminado: graficoDto.esEliminado || undefined,
      usuarioModificacion: usuarioAuditoria,
    })
    return await repo.update(id, datosActualizar)
  }



  

 
}
