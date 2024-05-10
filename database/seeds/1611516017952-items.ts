import { Items } from '@/core/administracion/items/entity/items.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class items1611516017952 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const item = [
      {
        nombre: 'año',
        color: '#2B3CE7',
        icono: 'calendar',
        posicion: '1',
        id_variable: '4',
        es_agrupador: false,
      },
      {
        nombre: 'recurso',
        color: '#2BE79A',
        icono: 'money',
        posicion: '2',
        id_variable: '4',
        es_agrupador: false,
      },
      {
        nombre: 'ejecucion',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '4',
        es_agrupador: false,
      },
      {
        nombre: 'año',
        color: '#2B3CE7',
        icono: 'calendar',
        posicion: '1',
        id_variable: '6',
        es_agrupador: false,
      },
      {
        nombre: 'recurso',
        color: '#2BE79A',
        icono: 'money',
        posicion: '2',
        id_variable: '6',
        es_agrupador: false,
      },
      {
        nombre: 'ejecucion',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '6',
        es_agrupador: false,
      },
      {
        nombre: 'año',
        color: '#2B3CE7',
        icono: 'calendar',
        posicion: '1',
        id_variable: '8',
        es_agrupador: true,
      },
      {
        nombre: 'recurso',
        color: '#2BE79A',
        icono: 'money',
        posicion: '2',
        id_variable: '8',
        es_agrupador: false,
      },
      {
        nombre: 'ejecucion',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '8',
        es_agrupador: false,
      },
      {
        nombre: 'año',
        color: '#2B3CE7',
        icono: 'calendar',
        posicion: '1',
        id_variable: '7',
        es_agrupador: true,
      },
      {
        nombre: 'recurso',
        color: '#2BE79A',
        icono: 'money',
        posicion: '2',
        id_variable: '7',
        es_agrupador: false,
      },
      {
        nombre: 'ejecucion',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '7',
        es_agrupador: false,
      },
      {
        nombre: 'año',
        color: '#2B3CE7',
        icono: 'calendar',
        posicion: '1',
        id_variable: '5',
        es_agrupador: false,
      },
      {
        nombre: 'recurso',
        color: '#2BE79A',
        icono: 'money',
        posicion: '2',
        id_variable: '5',
        es_agrupador: false,
      },
      {
        nombre: 'ejecucion',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '5',
        es_agrupador: false,
      },
    ]

    const it = item.map((item) => {
      return new Items({
        nombre: item.nombre,
        color: item.color,
        icono: item.icono,
        posicion: item.posicion,
        esEliminado: false,
        esAgrupador: item.es_agrupador,
        idVariable: item.id_variable,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(it)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
