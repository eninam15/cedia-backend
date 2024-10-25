import { TipoGrafico } from '@/core/administracion/tipo_grafico/entity/tipo_grafico.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class tipoGrafico1611516017930 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        nombre: 'Tabla General',
        descripcion: 'Gráfico tabla de información general',
      },
      {
        nombre: 'Barra Apilada',
        descripcion: 'Barras apiladas por categorías',
      },
      {
        nombre: 'Barra Horizontal',
        descripcion: 'Barras orientadas horizontalmente',
      },
      {
        nombre: 'Barra Basica',
        descripcion: 'Barras básicas comparativas',
      },
      {
        nombre: 'Pastel',
        descripcion: 'Gráfico de pastel por proporciones',
      },
      {
        nombre: 'Linea',
        descripcion: 'Gráfico lineal de tendencias',
      },
      {
        nombre: 'Embudo',
        descripcion: 'Gráfico de embudo comparativo',
      },
      {
        nombre: 'Dispersión',
        descripcion: 'Gráfico de puntos dispersos',
      },
      {
        nombre: 'Iconos Personas',
        descripcion: 'Gráfico con íconos de personas',
      },
      {
        nombre: 'Pastel Total',
        descripcion: 'Gráfico de pastel con total general',
      },
      {
        nombre: 'Iconos',
        descripcion: 'Gráfico con íconos personalizados',
      },
      {
        nombre: 'Barra Doble',
        descripcion: 'Gráfico de barras dobles',
      },
      {
        nombre: 'Grafico Indicadores Clave',
        descripcion: 'Comparación de información con iconos',
      },
      {
        nombre: 'Barra Comparativa',
        descripcion: 'Gráfico comparativo de barras',
      },
      {
        nombre: 'Mixto Barra Linea',
        descripcion: 'Barras con línea comparativa',
      },
      {
        nombre: 'Grafico Indicador',
        descripcion: 'Medición de Progreso',
      },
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
