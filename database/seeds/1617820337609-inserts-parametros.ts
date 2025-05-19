import { MigrationInterface, QueryRunner } from 'typeorm'
import { Parametro } from '@/application/parametro/entity'
import { USUARIO_SISTEMA } from '@/common/constants'

export class insertsParametros1617820337609 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // TIPO DOCUMENTO
    const items = [
      {
        codigo: 'TD-CI',
        nombre: 'Cédula de identidad',
        grupo: 'TD',
        descripcion: 'Cédula de Identidad',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TD-CIE',
        nombre: 'Cédula de identidad de extranjero',
        grupo: 'TD',
        descripcion: 'Cédula de identidad de extranjero',
        _transaccion: 'SEEDS',
      },
      // APPS
      {
        codigo: 'TAPP-B',
        nombre: 'Backend',
        grupo: 'TAPP',
        descripcion: 'Backend',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TAPP-F',
        nombre: 'Frontend',
        grupo: 'TAPP',
        descripcion: 'Frontend',
        _transaccion: 'SEEDS',
      },
      // NIVELES DE GOBIERNO
      {
        codigo: 'GAC',
        grupo: 'NV',
        nombre: 'Central',
        descripcion: 'Nivel Central',
      },
      {
        codigo: 'GAD',
        grupo: 'NV',
        nombre: 'Departamental',
        descripcion: 'Gobierno Autónomo Departamental',
      },
      {
        codigo: 'GAM',
        grupo: 'NV',
        nombre: 'Municipal',
        descripcion: 'Gobierno Autónomo Municipal',
      },
      {
        codigo: 'GAR',
        grupo: 'NV',
        nombre: 'Regional',
        descripcion: 'Gobierno Autónomo Regional',
      },
      {
        codigo: 'GAIOC',
        grupo: 'NV',
        nombre: 'Indígena Originario Campesino',
        descripcion: 'Gobierno Autónomo Indígena Originario Campesino',
      },
      // DEPARTAMENTOS
      {
        codigo: 'CH',
        nombre: 'Chuquisaca',
        grupo: 'DPTOS',
        descripcion: 'Departamento de Chuquisaca',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'LP',
        nombre: 'La Paz',
        grupo: 'DPTOS',
        descripcion: 'Departamento de La Paz',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'CB',
        nombre: 'Cochabamba',
        grupo: 'DPTOS',
        descripcion: 'Departamento de Cochabamba',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'OR',
        nombre: 'Oruro',
        grupo: 'DPTOS',
        descripcion: 'Departamento de Oruro',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'PT',
        nombre: 'Potosi',
        grupo: 'DPTOS',
        descripcion: 'Departamento de Potosi',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TJ',
        nombre: 'Tarija',
        grupo: 'DPTOS',
        descripcion: 'Departamento de Tarija',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'SC',
        nombre: 'Santa Cruz',
        grupo: 'DPTOS',
        descripcion: 'Departamento de Santa Cruz',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'BE',
        nombre: 'Beni',
        grupo: 'DPTOS',
        descripcion: 'Departamento de Beni',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'PD',
        nombre: 'Pando',
        grupo: 'DPTOS',
        descripcion: 'Departamento de Pando',
        _transaccion: 'SEEDS',
      },
      // ACCIONES
      // FRONTEND
      {
        codigo: 'TACCF-R',
        nombre: 'read',
        grupo: 'TACCF',
        descripcion: 'READ',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TACCF-U',
        nombre: 'update',
        grupo: 'TACCF',
        descripcion: 'UPDATE',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TACCF-C',
        nombre: 'create',
        grupo: 'TACCF',
        descripcion: 'CREATE',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TACCF-D',
        nombre: 'delete',
        grupo: 'TACCF',
        descripcion: 'DELETE',
        _transaccion: 'SEEDS',
      },
      // BACKEND
      {
        codigo: 'TACCB-G',
        nombre: 'GET',
        grupo: 'TACCB',
        descripcion: 'GET',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TACCB-U',
        nombre: 'UPDATE',
        grupo: 'TACCB',
        descripcion: 'UPDATE',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TACCF-P',
        nombre: 'PATCH',
        grupo: 'TACC',
        descripcion: 'PATCH',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TACCB-C',
        nombre: 'POST',
        grupo: 'TACCB',
        descripcion: 'POST',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TACCB-D',
        nombre: 'DELETE',
        grupo: 'TACCB',
        descripcion: 'DELETE',
        _transaccion: 'SEEDS',
      },
      // VISTAS
      {
        codigo: 'TVIS-G',
        nombre: 'General',
        grupo: 'TVIS',
        descripcion: 'Vista General',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TVIS-S',
        nombre: 'Sectorial',
        grupo: 'TVIS',
        descripcion: 'Vista Sectorial',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TVIS-C',
        nombre: 'Comparativa',
        grupo: 'TVIS',
        descripcion: 'Vista Comparativa',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TVIS-CR',
        nombre: 'Cruce de Variable',
        grupo: 'TVIS',
        descripcion: 'Vista Cruce de Variable',
        _transaccion: 'SEEDS',
      },
      {
        codigo: 'TVIS-GEO',
        nombre: 'Georreferenciación',
        grupo: 'TVIS',
        descripcion: 'Vista Georreferenciación',
        _transaccion: 'SEEDS',
      },
    ]
    const parametros = items.map((item) => {
      return new Parametro({
        codigo: item.codigo,
        nombre: item.nombre,
        grupo: item.grupo,
        descripcion: item.descripcion,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(parametros)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
