import { Variables } from '@/core/administracion/variables/entity/variables.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class variables1611516017951 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        nombre: 'Poblacion 2024',
        nombre_corto: 'P2024',
        unidad_medida:'CANTIDAD',
        color: '',
        icono: '',
        tipo_variable:'ENTERO',
        posicion:'',
        id_subsector:'1'
      },
      {
        nombre: 'Extensiones de Territorio km²',
        nombre_corto: 'EXT',
        unidad_medida:'KILOMETROS',
        color: '',
        icono: '',
        tipo_variable:'ENTERO',
        posicion:'',
        id_subsector:'1'
      }
  
    ]

    const variable = items.map((item) => {
      return new Variables({
        nombre: item.nombre,
        nombreCorto: item.nombre_corto,
        unidadMedida: item.unidad_medida,
        color:item.color,
        icono: item.icono,
        tipoVariable:item.tipo_variable,
        posicion:item.posicion,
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
