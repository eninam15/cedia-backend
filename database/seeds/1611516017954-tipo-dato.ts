import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'
import { TipoDato } from '@/core/administracion/tipo_dato/entity/tipo_dato.entity'

export class tipoDato1611516017954 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const item = [
      {
        nombre: 'integer',
        descripcion: 'Tipo de dato números enteros.',
      },
      {
        nombre: 'varchar',
        descripcion: 'Tipo de dato cadenas de texto con longitud variable.',
      },

      {
        nombre: 'date',
        descripcion: 'Tipo de dato que representa una fecha (año, mes, día).',
      },
      {
        nombre: 'timestamp',
        descripcion:
          'Tipo de dato que representa una fecha y hora con precisión.',
      },
      {
        nombre: 'float',
        descripcion: 'Tipo de dato que representa números en coma flotante.',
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
