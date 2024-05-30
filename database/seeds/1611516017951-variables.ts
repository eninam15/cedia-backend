import { Variables } from '@/core/administracion/variables/entity/variables.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class variables1611516017951 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        nombre: 'Poblacion 2024',
        nombre_corto: 'P2024',

        tipo_variable: 'ENTERO',
        posicion: '1',
        id_subsector: '1',
        id_grafico: '1',
      },
      {
        nombre: 'Extensiones de Territorio km²',
        nombre_corto: 'EXT',

        tipo_variable: 'ENTERO',
        posicion: '2',
        id_subsector: '1',
        id_grafico: '1',
      },
      {
        nombre: 'Dependencia fiscal',
        nombre_corto: 'DF',

        tipo_variable: 'ENTERO',
        posicion: '3',
        id_subsector: '2',
        id_grafico: '1',
      },
      {
        nombre: 'Composicion 2022',
        nombre_corto: 'CM',

        tipo_variable: 'ENTERO',
        posicion: '4',
        id_subsector: '2',
        id_grafico: '4',
      },
      {
        nombre: 'Ejecucion gasto total',
        nombre_corto: 'EGT',

        tipo_variable: 'ENTERO',
        posicion: '5',
        id_subsector: '3',
        id_grafico: '5',
      },
      {
        nombre: 'Distribucion gasto sectorial',
        nombre_corto: 'DGS',

        tipo_variable: 'ENTERO',
        posicion: '6',
        id_subsector: '3',
        id_grafico: '3',
      },
      {
        nombre: 'Cuentas fiscales',
        nombre_corto: 'CF',

        tipo_variable: 'ENTERO',
        posicion: '7',
        id_subsector: '4',
        id_grafico: '1',
      },
      {
        nombre: 'Recursos 2011 - 2024',
        nombre_corto: 'RR',

        tipo_variable: 'ENTERO',
        posicion: '8',
        id_subsector: '5',
        id_grafico: '2',
      },
      {
        nombre: 'Gastos 2011 - 2024',
        nombre_corto: 'GS',

        tipo_variable: 'ENTERO',
        posicion: '9',
        id_subsector: '5',
        id_grafico: '1',
      },

      /* datos generales */
      {
        nombre: 'Población',
        nombre_corto: 'PB',

        tipo_variable: 'ENTERO',
        posicion: '1',
        id_subsector: '6',
        id_grafico: '6',
      },
      {
        nombre: 'Organo Ejecutivo',
        nombre_corto: 'OE',

        tipo_variable: 'ENTERO',
        posicion: '1',
        id_subsector: '7',
        id_grafico: '6',
      },

      {
        nombre: 'Población empadronada',
        nombre_corto: 'PBE',

        tipo_variable: 'ENTERO',
        posicion: '1',
        id_subsector: '8',
        id_grafico: '5',
      },

      /* GEOREFERENCIA */
      {
        nombre: 'Coparticipación tributaria',
        nombre_corto: 'CP',

        tipo_variable: 'ENTERO',
        posicion: '1',
        id_subsector: '2',
        id_grafico: '5',
      },

      {
        nombre: 'Niñez',
        nombre_corto: 'NI',

        tipo_variable: 'ENTERO',
        posicion: '10',
        id_subsector: '5',
        id_grafico: '5',
      },
    ]

    // const variable = items.map((item) => {
    //   return new Variables({
    //     nombre: item.nombre,
    //     nombreCorto: item.nombre_corto,
    //     esEliminado: false,
    //     posicion: item.posicion,
    //     idSubsector: item.id_subsector,
    //     idGrafico: item.id_grafico,
    //     estado: 'ACTIVO',
    //     transaccion: 'SEEDS',
    //     usuarioCreacion: USUARIO_SISTEMA,
    //   })
    // })
    // await queryRunner.manager.save(variable)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
