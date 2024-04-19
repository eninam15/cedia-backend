//import { UsuarioRol } from '@/core/authorization/entity/usuario-rol.entity'
import { Tipo_Entidad} from '@/core/administracion/tipo_entidad/entity/tipo_entidad.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class tipoEntidad1611516017926 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        
        nombre: 'GAD', 
       
      },
      {
        nombre: 'GAM', 
      },
      {
        nombre: 'GAR', 
      },
      {
        nombre: 'GAIOC', 
      },
      
    ]
    const tipoEntidad = items.map((item) => {
      return new Tipo_Entidad({
        nombre: item.nombre,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(tipoEntidad)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
