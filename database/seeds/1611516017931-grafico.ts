import { Grafico } from '@/core/administracion/grafico/entity/grafico.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class grafico1611516017931 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        titulo: 'Grafico Lineal',
        colorFondoTitulo:'#2B59E7',
        idTipografico:'2',
      },
      {
        titulo: 'Grafico en Barra',
        colorFondoTitulo:'#2BD6E7',
        idTipografico:'1',
      },
      
    ]

    const grafico = items.map((item) => {
      return new Grafico({
        titulo: item.titulo,
        colorFondoTitulo:item.colorFondoTitulo,
        idTipoGrafico:item.idTipografico,
        esEliminado:false,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(grafico)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
