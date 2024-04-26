/*import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'
import { SubSector } from '@/core/administracion/sub_sector/entity/sub_sector.entity'

export class subsector1611516017929 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        nombre: 'datos generales',
        nombre_corto: 'dg',
        icono: 'clear_all',
        id_sector: '1',
      },
    ]

    const subsector = items.map((item) => {
      return new SubSector({
        nombre: item.nombre,
        nombreCorto: item.nombre_corto,
        icono: item.icono,

        idSector: item.id_sector,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(subsector)
  }

 
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
*/
