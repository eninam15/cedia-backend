//import { Items } from '@/core/administracion/items/entity/items.entity'
import { EntidadVariables } from '@/core/administracion/entidad_variables/entity/entidad-variables.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class entidadVariables1611516017953 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const item = [
      {
        dato_registro: {
            "año": "2011",
            "recurso": "Coparticipaci�n tributaria",
            "ejecucion": "1.19347066"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2016",
            "recurso": "Coparticipaci�n tributaria",
            "ejecucion": "2.19889439"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2022",
            "recurso": "Coparticipaci�n tributaria",
            "ejecucion": "2.25257248"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2011",
            "recurso": "Cuenta Especial del Di�logo Nacional 2000 (HIPC II)",
            "ejecucion": "0.17155286"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2016",
            "recurso": "Cuenta Especial del Di�logo Nacional 2000 (HIPC II)",
            "ejecucion": "0.14315437"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2011",
            "recurso": "Impuesto a la Participaci�n en Juegos (IPJ)",
            "ejecucion": "0"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2016",
            "recurso": "Impuesto a la Participaci�n en Juegos (IPJ)",
            "ejecucion": "0.0002112"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2022",
            "recurso": "Alquileres, intereses y otras rentas de la propiedad",
            "ejecucion": "0.019316"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2016",
            "recurso": "Impuestos Municipales",
            "ejecucion": "0.0136"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2022",
            "recurso": "Impuestos Municipales",
            "ejecucion": "0"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2022",
            "recurso": "Patentes Municipales",
            "ejecucion": "0"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2011",
            "recurso": "Derechos, multas",
            "ejecucion": "0.11366816"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2016",
            "recurso": "Derechos, multas",
            "ejecucion": "0.000042"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2022",
            "recurso": "Derechos, multas",
            "ejecucion": "0.0040025"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2011",
            "recurso": "Impuesto Directo a los Hidrocarburos (IDH)",
            "ejecucion": "0.66410171"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2016",
            "recurso": "Impuesto Directo a los Hidrocarburos (IDH)",
            "ejecucion": "0.46638789"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2022",
            "recurso": "Impuesto Directo a los Hidrocarburos (IDH)",
            "ejecucion": "0.58568167"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2011",
            "recurso": "Venta de Bienes y Servicios de las Adm. P�bs.",
            "ejecucion": "0"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2016",
            "recurso": "Venta de Bienes y Servicios de las Adm. P�bs.",
            "ejecucion": "0.00776492"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      {
        dato_registro: {
            "año": "2022",
            "recurso": "Venta de Bienes y Servicios de las Adm. P�bs.",
            "ejecucion": "0.0296624"
            },
        id_entidad: '95',
        id_variable: '8',
        
      },
      
    ]

    const entidadVariables = item.map((item) => {
      return new EntidadVariables({
        datoRegistro: item.dato_registro,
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

