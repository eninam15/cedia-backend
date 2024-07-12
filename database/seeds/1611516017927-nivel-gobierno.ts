//import { UsuarioRol } from '@/core/authorization/entity/usuario-rol.entity'
import { Nivel_Gobierno} from '@/core/administracion/nivel_gobierno/entity/nivel_gobierno.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class nivelGobierno1611516017927 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {
        
        nombre: 'Gobierno Autonomo Departamental', 
        nombre_corto: 'GAD', 
       
      },
      {
        nombre: 'Gobierno Autonomo Municipal',
        nombre_corto: 'GAM', 
      },
      {
        nombre: 'Gobierno Autonomo Regional', 
        nombre_corto: 'GAR', 
      },
      {
        nombre: 'Gobierno Autonomo Indígena Originario Campesino', 
        nombre_corto: 'GAIOC', 
      },
    ]
    const categoriaEntidad = items.map((item) => {
      return new Nivel_Gobierno({
        nombre: item.nombre,
        nombreCorto:item.nombre_corto,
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
