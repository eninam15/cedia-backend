import { Sector } from '@/core/administracion/sector/entity/sector.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class sector1611516017929 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        codigo_sector: '901',
        nombre: 'Ficha General de Chuquisaca',

        nombre_corto: 'FGCH',
        tipo_sector: 'GENERAL',
        color_primario: '',
        es_eliminado: '0',
        fecha_inicio: new Date(),
        fecha_fin: new Date(),
        color_secundario: '',
      },
      {
        codigo_sector: '902',
        nombre: 'Fiscal',

        nombre_corto: 'FSC',
        tipo_sector: 'FISCAL',
        color_primario: '',
        es_eliminado: '0',
        fecha_inicio: new Date(),
        fecha_fin: new Date(),
        color_secundario: '',
      },
      {
        codigo_sector: '903',
        nombre: 'Genero',

        nombre_corto: 'GR',
        tipo_sector: 'GENERO',
        color_primario: '',
        es_eliminado: '0',
        fecha_inicio: new Date(),
        fecha_fin: new Date(),
        color_secundario: '',
      },
    ]

    // const sector = items.map((item) => {
    //   return new Sector({
    //     codigoSector: item.codigo_sector,
    //     nombre: item.nombre,
    //     nombreCorto: item.nombre_corto,
    //     colorPrimario: item.color_primario,
    //     colorSecundario: item.color_secundario,
    //     fechaInicio: item.fecha_inicio,
    //     fechaFin: item.fecha_fin,
    //     esEliminado: false,
    //     estado: 'ACTIVO',
    //     transaccion: 'SEEDS',
    //     usuarioCreacion: USUARIO_SISTEMA,
    //   })
    // })
    // await queryRunner.manager.save(sector)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
