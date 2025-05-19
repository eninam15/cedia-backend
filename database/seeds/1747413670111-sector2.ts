import { Sector } from '@/application/sector/entity/sector.entity'
import { Subsector } from '@/application/sector/entity/subsector.entity'
import { Visualizacion } from '@/application/sector/entity/visualizacion.entity'
import { Subvariable } from '@/application/variable/entity/subvariable.entity'
import { Variable } from '@/application/variable/entity/variable.entity'
import { USUARIO_SISTEMA } from '@/common/constants'
import { MigrationInterface, QueryRunner } from 'typeorm'

export class Sector21747413670111 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const sectores = [
      {
        nombre: 'Ficha Fiscal Municipal',
        colorPrimario: '#FF5733',
        colorSecundario: '#33C3FF',
        colorTerciario: '#8D33FF',
        subsectores: [
          {
            nombre: 'Gastos',
            icono: 'attach_money',
            variables: [
              {
                nombre: 'Distribución del gsto sectorial (MM Bs. y porcentaje)',
                codigoGrafica: 'GBH',
                descripcion:
                  'Datos sobre la distribución del gsto sectorial (MM Bs. y porcentaje)',
                dimension: '100',
                subvariables: [
                  {
                    nombre: 'Sector',
                    codigoTipo: 'STR',
                    agrupador: true,
                  },
                  {
                    nombre: 'Ppto ejecutado (MM Bs.)',
                    codigoTipo: 'NUM',
                    cruceVariable: false,
                  },
                ],
              },
            ],
            vistas: ['TVIS-S', 'TVIS-C', 'TVIS-CR'],
          },
        ],
      },
    ]

    for (const sector of sectores) {
      const sectorResult = await queryRunner.manager.save(
        new Sector({
          nombre: sector.nombre,
          colorPrimario: sector.colorPrimario,
          colorSecundario: sector.colorSecundario,
          colorTerciario: sector.colorTerciario,
          estado: 'ACTIVO',
          transaccion: 'SEEDS',
          usuarioCreacion: USUARIO_SISTEMA,
        })
      )

      for (const subsector of sector.subsectores) {
        const subsectorResult = await queryRunner.manager.save(
          new Subsector({
            nombre: subsector.nombre,
            icono: subsector.icono,
            idSector: sectorResult.id,
            estado: 'ACTIVO',
            transaccion: 'SEEDS',
            usuarioCreacion: USUARIO_SISTEMA,
          })
        )

        for (const vista of subsector.vistas) {
          await queryRunner.manager.save(
            new Visualizacion({
              codigoVista: vista,
              idSubsector: subsectorResult.id,
              estado: 'ACTIVO',
              transaccion: 'SEEDS',
              usuarioCreacion: USUARIO_SISTEMA,
            })
          )
        }

        for (const variable of subsector.variables) {
          const variableResult = await queryRunner.manager.save(
            new Variable({
              nombre: variable.nombre,
              codigoGrafica: variable.codigoGrafica,
              descripcion: variable.descripcion,
              dimension: variable.dimension,
              idSubsector: subsectorResult.id,
              estado: 'ACTIVO',
              transaccion: 'SEEDS',
              usuarioCreacion: USUARIO_SISTEMA,
            })
          )

          for (const subvariable of variable.subvariables) {
            await queryRunner.manager.save(
              new Subvariable({
                nombre: subvariable.nombre,
                codigoTipo: subvariable.codigoTipo,
                agrupador: subvariable?.agrupador,
                cruceVariable: subvariable?.cruceVariable,
                idVariable: variableResult.id,
                estado: 'ACTIVO',
                transaccion: 'SEEDS',
                usuarioCreacion: USUARIO_SISTEMA,
              })
            )
          }
        }
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
