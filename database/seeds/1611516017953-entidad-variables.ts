//import { Items } from '@/core/administracion/items/entity/items.entity'
import { EntidadVariables } from '@/core/administracion/entidad_variables/entity/entidad-variables.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class entidadVariables1611516017953 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const item = [
      {
        dato_registro: {
          año: '2011',
          recurso: 'Coparticipacion tributaria',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2016',
          recurso: 'Coparticipacion tributaria',
          ejecucion: '20',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipacion tributaria',
          ejecucion: '25',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2011',
          recurso: 'Cuenta Especial del Dialogo Nacional 2000 (HIPC II)',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2016',
          recurso: 'Cuenta Especial del Dialogo Nacional 2000 (HIPC II)',
          ejecucion: '14',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2011',
          recurso: 'Impuesto a la Participacion en Juegos (IPJ)',
          ejecucion: '20',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2016',
          recurso: 'Impuesto a la Participacion en Juegos (IPJ)',
          ejecucion: '30',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Alquileres, intereses y otras rentas de la propiedad',
          ejecucion: '15',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2016',
          recurso: 'Impuestos Municipales',
          ejecucion: '35',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Impuestos Municipales',
          ejecucion: '45',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Patentes Municipales',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2011',
          recurso: 'Derechos, multas',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2016',
          recurso: 'Derechos, multas',
          ejecucion: '15',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Derechos, multas',
          ejecucion: '5',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2011',
          recurso: 'Impuesto Directo a los Hidrocarburos (IDH)',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2016',
          recurso: 'Impuesto Directo a los Hidrocarburos (IDH)',
          ejecucion: '15',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Impuesto Directo a los Hidrocarburos (IDH)',
          ejecucion: '7',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2011',
          recurso: 'Venta de Bienes y Servicios de las Adm. Pubs.',
          ejecucion: '30',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2016',
          recurso: 'Venta de Bienes y Servicios de las Adm. Pubs.',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Venta de Bienes y Servicios de las Adm. Pubs.',
          ejecucion: '90',
        },
        id_entidad: '95',
        id_variable: '8',
      },
      /* gasto sectorial */
      {
        dato_registro: {
          año: '2022',
          recurso: 'ADMINISTRACION GENERAL',
          ejecucion: '48',
        },
        id_entidad: '95',
        id_variable: '6',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'AGROPECUARIO',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '6',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'CULTURA',
          ejecucion: '5',
        },
        id_entidad: '95',
        id_variable: '6',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'DEPORTES',
          ejecucion: '3',
        },
        id_entidad: '95',
        id_variable: '6',
      },

      /* Composicion 2022 */
      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipación tributaria',
          ejecucion: '25',
        },
        id_entidad: '95',
        id_variable: '4',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Patentes Forestales',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '4',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Alquileres, intereses y otras rentas de la propiedad',
          ejecucion: '18',
        },
        id_entidad: '95',
        id_variable: '4',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Impuestos Municipales',
          ejecucion: '35',
        },
        id_entidad: '95',
        id_variable: '4',
      },

      /* grafico tipo line */
      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipacion tributaria',
          ejecucion: '120',
        },
        id_entidad: '95',
        id_variable: '7',
      },
      {
        dato_registro: {
          año: '2023',
          recurso: 'Coparticipacion tributaria',
          ejecucion: '132',
        },
        id_entidad: '95',
        id_variable: '7',
      },
      {
        dato_registro: {
          año: '2024',
          recurso: 'Coparticipacion tributaria',
          ejecucion: '101',
        },
        id_entidad: '95',
        id_variable: '7',
      },

      {
        dato_registro: {
          año: '2022',
          recurso: 'Impuesto a la Participacion en Juegos (IPJ)',
          ejecucion: '220',
        },
        id_entidad: '95',
        id_variable: '7',
      },
      {
        dato_registro: {
          año: '2023',
          recurso: 'Impuesto a la Participacion en Juegos (IPJ)',
          ejecucion: '182',
        },
        id_entidad: '95',
        id_variable: '7',
      },
      {
        dato_registro: {
          año: '2024',
          recurso: 'Impuesto a la Participacion en Juegos (IPJ)',
          ejecucion: '191',
        },
        id_entidad: '95',
        id_variable: '7',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Impuestos Municipales',
          ejecucion: '150',
        },
        id_entidad: '95',
        id_variable: '7',
      },
      {
        dato_registro: {
          año: '2023',
          recurso: 'Impuestos Municipales',
          ejecucion: '232',
        },
        id_entidad: '95',
        id_variable: '7',
      },
      {
        dato_registro: {
          año: '2024',
          recurso: 'Impuestos Municipales',
          ejecucion: '201',
        },
        id_entidad: '95',
        id_variable: '7',
      },

      /* ejecucion gasto total */
      {
        dato_registro: {
          año: '2022',
          recurso: 'ADMINISTRACION GENERAL',
          ejecucion: '48',
        },
        id_entidad: '95',
        id_variable: '5',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'AGROPECUARIO',
          ejecucion: '10',
        },
        id_entidad: '95',
        id_variable: '5',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'CULTURA',
          ejecucion: '5',
        },
        id_entidad: '95',
        id_variable: '5',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'DEPORTES',
          ejecucion: '3',
        },
        id_entidad: '95',
        id_variable: '5',
      },

      /* datos generales fiscal */
      {
        dato_registro: {
          año: '2022',
          recurso: 'Censo 2012',
          ejecucion: '16953',
        },
        id_entidad: '95',
        id_variable: '10',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Población',
          ejecucion: '-7%',
        },
        id_entidad: '95',
        id_variable: '10',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Superficie (Km2)',
          ejecucion: '1385',
        },
        id_entidad: '95',
        id_variable: '10',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Alcalde',
          ejecucion: 'Felipe Mamani',
        },
        id_entidad: '95',
        id_variable: '11',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Organización Politica',
          ejecucion: 'ABCD',
        },
        id_entidad: '95',
        id_variable: '11',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Votación',
          ejecucion: '73%',
        },
        id_entidad: '95',
        id_variable: '11',
      },

      /* comparativa */
      {
        dato_registro: {
          año: '2022',
          recurso: 'Enero',
          ejecucion: '150',
        },
        id_entidad: '8',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Febrero',
          ejecucion: '286',
        },
        id_entidad: '8',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Marzo',
          ejecucion: '368',
        },
        id_entidad: '8',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Abril',
          ejecucion: '125',
        },
        id_entidad: '8',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Mayo',
          ejecucion: '985',
        },
        id_entidad: '8',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Junio',
          ejecucion: '1050',
        },
        id_entidad: '8',
        id_variable: '12',
      },

      {
        dato_registro: {
          año: '2022',
          recurso: 'Enero',
          ejecucion: '150',
        },
        id_entidad: '6',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Febrero',
          ejecucion: '286',
        },
        id_entidad: '6',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Marzo',
          ejecucion: '368',
        },
        id_entidad: '6',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Abril',
          ejecucion: '125',
        },
        id_entidad: '6',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Mayo',
          ejecucion: '985',
        },
        id_entidad: '6',
        id_variable: '12',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Junio',
          ejecucion: '1050',
        },
        id_entidad: '6',
        id_variable: '12',
      },
      /* GEOREFERENCIA */
      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipación tributariaio',
          ejecucion: '35',
        },
        id_entidad: '1',
        id_variable: '13',
      },

      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipación tributariaio',
          ejecucion: '99',
        },
        id_entidad: '3',
        id_variable: '13',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipación tributariaio',
          ejecucion: '101',
        },
        id_entidad: '4',
        id_variable: '13',
      },
      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipación tributariaio',
          ejecucion: '185',
        },
        id_entidad: '5',
        id_variable: '13',
      },

      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipación tributariaio',
          ejecucion: '201',
        },
        id_entidad: '7',
        id_variable: '13',
      },

      {
        dato_registro: {
          año: '2022',
          recurso: 'Coparticipación tributariaio',
          ejecucion: '300',
        },
        id_entidad: '9',
        id_variable: '13',
      },
    ]

    const entidadVariables = item.map((item) => {
      return new EntidadVariables({
        datoRegistro: item.dato_registro,
        esEliminado: false,
        idEntidad: item.id_entidad,
        idVariable: item.id_variable,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(entidadVariables)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
