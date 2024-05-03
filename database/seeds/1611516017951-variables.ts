import { Variables } from '@/core/administracion/variables/entity/variables.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class variables1611516017951 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        nombre: 'Poblacion 2024',
        nombre_corto: 'P2024',
        unidad_medida: 'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '1',
      },
      {
        nombre: 'Extensiones de Territorio km²',
        nombre_corto: 'EXT',
        unidad_medida: 'KILOMETROS',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '1',
      },
      {
        nombre: 'Dependencia fiscal',
        nombre_corto: 'DF',
        unidad_medida: 'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '2',
      },
      {
        nombre: 'Composicion 2024',
        nombre_corto: 'CM',
        unidad_medida: 'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '2',
      },
      {
        nombre: 'Ejecucion gasto total',
        nombre_corto: 'EGT',
        unidad_medida: 'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '3',
      },
      {
        nombre: 'Distribucion gasto sectorial',
        nombre_corto: 'DGS',
        unidad_medida: 'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '3',
      },
      {
        nombre: 'Cuentas fiscales',
        nombre_corto: 'CF',
        unidad_medida: 'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '4',
      },
      {
        nombre: 'Recursos 2011 - 2024',
        nombre_corto: 'RR',
        unidad_medida: 'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '5',
      },
      {
        nombre: 'Gastos 2011 - 2024',
        nombre_corto: 'GS',
        unidad_medida: 'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable: 'ENTERO',
        posicion: '',
        id_subsector: '5',
      },
    ]

    const variable = items.map((item) => {
      return new Variables({
        nombre: item.nombre,
        nombreCorto: item.nombre_corto,
        unidadMedida: item.unidad_medida,
        color: item.color,
        icono: item.icono,
        tipoVariable: item.tipo_variable,
        posicion: item.posicion,
        idSubsector: item.id_subsector,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(variable)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
