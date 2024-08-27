import { TipoGrafico } from '@/core/administracion/tipo_grafico/entity/tipo_grafico.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class tipoGrafico1611516017930 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        descripcion: 'Texto',
        nombre: 'DATOS GENERALES',
      },

      {
        descripcion: 'BarStackedColumnChart',
        nombre: 'Gráfico de Barras Apiladas (DEPENDENCIA FISCAL)',
      },
      {
        descripcion: 'BarWorldPopulation',
        nombre: 'Gráfico de Barras - HORIZONTAL (DISTRIBUCION DE GASTO)',
      },
      {
        descripcion: 'BarBasic',
        nombre: 'Gráfico de Barras Básico',
      },
      {
        descripcion: 'PieDoughnutChart',
        nombre: 'Gráfico  Pastel (RECURSOS PROPIOS)',
      },

      {
        descripcion: 'LineStacketChart',
        nombre: 'Gráfico LINEAL (CUENTAS FISCALES)',
      },
      {
        descripcion: 'FunnelCustomized',
        nombre: 'Gráfico de Comparativa (POBLACION)',
      },

      {
        descripcion: 'ScatterChart',
        nombre: 'Gráfico dispersión',
      },
      {
        descripcion: 'PersonasChart',
        nombre: 'Gráfico Icono Personas',
      },
      {
        descripcion: 'PieDoughnutTotalChart',
        nombre: 'Gráfico Pastel Total',
      },
      {
        descripcion: 'IconosChart',
        nombre: 'Gráfico iconos',
      },
      {
        descripcion: 'BarDouble',
        nombre: 'Gráfico Barra Personalizada',
      },
      {
        descripcion: 'SaludEducacion',
        nombre: 'Gráfico Salud Educación',
      },
      {
        descripcion: 'BarWorldComparativa',
        nombre: 'Gráfico Comparativa Barras',
      },

      // {
      //   descripcion: 'MapaChart',
      //   nombre: 'Gráfico mapa (GEOREFERENCIA)',
      // },
    ]

    const tipoGrafico = items.map((item) => {
      return new TipoGrafico({
        descripcion: item.descripcion,
        nombre: item.nombre,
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
