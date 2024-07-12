import { Grafico } from '@/core/administracion/grafico/entity/grafico.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class grafico1611516017931 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        titulo: 'Grafico Lineal',
        colorFondoTitulo: '#2B59E7',
        ancho: '100',
        idTipografico: '3',
      },
      {
        titulo: 'Grafico en Barra',
        colorFondoTitulo: '#2BD6E7',
        ancho: '100',
        idTipografico: '1',
      },
      {
        titulo: 'Grafico barra horizontal',
        colorFondoTitulo: '#2BD6E7',
        ancho: '50',
        idTipografico: '2',
      },
      {
        titulo: 'Grafico Pie',
        colorFondoTitulo: '#2BD6E7',
        ancho: '100',
        idTipografico: '4',
      },
      {
        titulo: 'Grafico barra vertical',
        colorFondoTitulo: '#2BD6E7',
        ancho: '100',
        idTipografico: '5',
      },
      {
        titulo: 'Grafico tabla',
        colorFondoTitulo: '#2BD6E7',
        ancho: '50',
        idTipografico: '6',
      },
    ]

    // const grafico = items.map((item) => {
    //   return new Grafico({
    //     titulo: item.titulo,
    //     colorFondoTitulo: item.colorFondoTitulo,
    //     ancho: item.ancho,
    //     idTipoGrafico: item.idTipografico,
    //     esEliminado: false,
    //     estado: 'ACTIVO',
    //     transaccion: 'SEEDS',
    //     usuarioCreacion: USUARIO_SISTEMA,
    //   })
    // })
    // await queryRunner.manager.save(grafico)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
