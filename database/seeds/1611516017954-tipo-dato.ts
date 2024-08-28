import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'
import { TipoDato } from '@/core/administracion/tipo_dato/entity/tipo_dato.entity'

export class tipoDato1611516017954 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const item = [
      {
        nombre: 'integer',
        descripcion: 'Números enteros (1,2,3,4)',
      },
      {
        nombre: 'varchar',
        descripcion: 'Texto y número (12texto)',
      },

      {
        nombre: 'date',
        descripcion: 'Fecha (2008/12/31)',
      },
      {
        nombre: 'timestamp',
        descripcion: 'Fecha y hora (2008/12/31,13:00:59)',
      },
      {
        nombre: 'float',
        descripcion: 'Números decimales (10.12)',
      },
    ]

    const it = item.map((item) => {
      return new TipoDato({
        nombre: item.nombre,
        descripcion: item.descripcion,
        esEliminado: false,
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
