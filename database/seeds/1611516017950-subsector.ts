import { SubSector } from '@/core/administracion/sub_sector/entity/sub_sector.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class subSector1611516017950 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        nombre: 'Sub Sector Datos Generales Chuquisaca',
        nombre_corto: 'SSDGCH',
        icono: '',
        id_sector: '1',
        id_grafico: '1',
      },
      {
        nombre: 'Recursos',
        nombre_corto: 'RC',
        icono: '',
        id_sector: '2',
        id_grafico: '1',
      },
      {
        nombre: 'Gastos',
        nombre_corto: 'GS',
        icono: '',
        id_sector: '2',
        id_grafico: '1',
      },
      {
        nombre: 'Saldos',
        nombre_corto: 'SL',
        icono: '',
        id_sector: '2',
        id_grafico: '1',
      },
      {
        nombre: 'Series Historicas',
        nombre_corto: 'SH',
        icono: '',
        id_sector: '2',
        id_grafico: '1',
      },
    ]

    const subSector = items.map((item) => {
      return new SubSector({
        nombre: item.nombre,
        nombreCorto: item.nombre_corto,
        icono: item.icono,
        idSector: item.id_sector,
        idGrafico:item.id_grafico,
        esEliminado:false,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(subSector)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
