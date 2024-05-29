import { Items } from '@/core/administracion/items/entity/items.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class items1611516017952 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const item = [
      {
        nombre: 'Coparticipacióntributaria',
        color: '#2B3CE7',
        icono: 'calendar',
        posicion: '1',
        id_variable: '4',
        es_agrupador: false,
      },
      {
        nombre: 'PatentesForestales',
        color: '#2BE79A',
        icono: 'money',
        posicion: '2',
        id_variable: '4',
        es_agrupador: false,
      },
      {
        nombre: 'Alquileresintereses',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '4',
        es_agrupador: false,
      },
      {
        nombre: 'ImpuestosMunicipales',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '4',
        es_agrupador: false,
      },
      {
        nombre: 'ADMINISTRACIONGENERAL',
        color: '#2B3CE7',
        icono: 'calendar',
        posicion: '1',
        id_variable: '6',
        es_agrupador: false,
      },
      {
        nombre: 'AGROPECUARIO',
        color: '#2BE79A',
        icono: 'money',
        posicion: '2',
        id_variable: '6',
        es_agrupador: false,
      },
      {
        nombre: 'CULTURA',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '6',
        es_agrupador: false,
      },
      {
        nombre: 'DEPORTES',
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
        nombre: 'ADMINISTRACIONGENERAL',
        color: '#2B3CE7',
        icono: 'calendar',
        posicion: '1',
        id_variable: '5',
        es_agrupador: false,
      },
      {
        nombre: 'AGROPECUARIO',
        color: '#2BE79A',
        icono: 'money',
        posicion: '2',
        id_variable: '5',
        es_agrupador: false,
      },
      {
        nombre: 'CULTURA',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '5',
        es_agrupador: false,
      },
      {
        nombre: 'DEPORTES',
        color: '#E72B5B',
        icono: 'porcentaje',
        posicion: '3',
        id_variable: '5',
        es_agrupador: false,
      },

      /* datos generales fiscal */
      {
        nombre: 'Censo 2012',
        color: '#2B3CE7',
        icono: 'event_busy',
        posicion: '1',
        id_variable: '10',
        es_agrupador: false,
      },
      {
        nombre: 'Población',
        color: '#2B3CE7',
        icono: 'add_comment',
        posicion: '1',
        id_variable: '10',
        es_agrupador: false,
      },

      {
        nombre: 'Superficie (Km2)',
        color: '#2B3CE7',
        icono: 'account_circle',
        posicion: '1',
        id_variable: '10',
        es_agrupador: false,
      },

      {
        nombre: 'Alcalde',
        color: '#2B3CE7',
        icono: 'assured_workload',
        posicion: '1',
        id_variable: '11',
        es_agrupador: false,
      },
      {
        nombre: 'Organización Politica',
        color: '#2B3CE7',
        icono: 'assured_workload',
        posicion: '1',
        id_variable: '11',
        es_agrupador: false,
      },

      {
        nombre: 'Votación',
        color: '#2B3CE7',
        icono: 'arrow_right_alt',
        posicion: '1',
        id_variable: '11',
        es_agrupador: false,
      },
      /* comparativa */
      {
        nombre: 'Enero',
        color: '#2B3CE7',
        icono: 'arrow_right_alt',
        posicion: '1',
        id_variable: '12',
        es_agrupador: false,
      },
      {
        nombre: 'Febrero',
        color: '#2B3CE7',
        icono: 'arrow_right_alt',
        posicion: '2',
        id_variable: '12',
        es_agrupador: false,
      },
      {
        nombre: 'Marzo',
        color: '#2B3CE7',
        icono: 'arrow_right_alt',
        posicion: '3',
        id_variable: '12',
        es_agrupador: false,
      },
      {
        nombre: 'Abrir',
        color: '#2B3CE7',
        icono: 'arrow_right_alt',
        posicion: '4',
        id_variable: '12',
        es_agrupador: false,
      },
      {
        nombre: 'Mayo',
        color: '#2B3CE7',
        icono: 'arrow_right_alt',
        posicion: '5',
        id_variable: '12',
        es_agrupador: false,
      },
      {
        nombre: 'Junio',
        color: '#2B3CE7',
        icono: 'arrow_right_alt',
        posicion: '6',
        id_variable: '12',
        es_agrupador: false,
      },

      /* GEOREFERENCIA */
      {
        nombre: 'Coparticipación tributaria',
        color: '#2B3CE7',
        icono: 'arrow_right_alt',
        posicion: '6',
        id_variable: '13',
        es_agrupador: false,
      },

      {
        nombre: 'hombre',
        color: '#0bc9b1',
        icono: 'man_2',
        posicion: '6',
        id_variable: '14',
        es_agrupador: false,
      },

      {
        nombre: 'mujer',
        color: '#09ad99',
        icono: 'woman_2',
        posicion: '6',
        id_variable: '14',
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
