//import { UsuarioRol } from '@/core/authorization/entity/usuario-rol.entity'
import { Categoria_Entidad} from '@/core/administracion/categoria_entidad/entity/categoria_entidad.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class categoriaEntidad1611516017925 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        
        nombre: 'A', 
       
      },
      {
        nombre: 'B', 
      },
      {
        nombre: 'C', 
      },
      {
        nombre: 'D',
      },
    ]
    const categoriaEntidad = items.map((item) => {
      return new Categoria_Entidad({
        nombre: item.nombre,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(categoriaEntidad)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
