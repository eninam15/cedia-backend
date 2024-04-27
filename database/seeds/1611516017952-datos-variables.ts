import { DatosVariables } from '@/core/administracion/datos_variables/entity/datos_variables.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class datosVariables1611516017952 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        valor: '654000',
        id_entidad: '1',/*(Departamento) Chuquisaca */
        id_variable:'1' /*(Poblacion 2024) */
      },
      {
        valor: '51524',
        id_entidad: '1',/*(Departamento) Chuquisaca */
        id_variable:'2' /*(Extensiones de Territorio) */
      }
  
    ]

    const datosVariables = items.map((item) => {
      return new DatosVariables({
        valor: item.valor,
        idEntidad: item.id_entidad,
        idVariable: item.id_variable,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(datosVariables)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
