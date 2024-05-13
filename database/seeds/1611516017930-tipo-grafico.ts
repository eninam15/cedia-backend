import { TipoGrafico } from '@/core/administracion/tipo_grafico/entity/tipo_grafico.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class tipoGrafico1611516017930 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        descripcion: 'bar',
      },
      {
        descripcion: 'bar_horizontal',
      },
      {
        descripcion: 'line',
      },
      {
        descripcion: 'radar',
      },
      {
        descripcion: 'polarArea',
      },
      {
        descripcion: 'pie',
      },
      {
        descripcion: 'doughnut',
      },
      {
        descripcion: 'bubble',
      },
      {
        descripcion: 'clave_valor',
      },
      {
        descripcion: 'bar_vertical',
      },
      {
        descripcion: 'table',
      },
    ]

    const tipoGrafico = items.map((item) => {
      return new TipoGrafico({
        descripcion: item.descripcion,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(tipoGrafico)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
