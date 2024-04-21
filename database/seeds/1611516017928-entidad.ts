//import { UsuarioRol } from '@/core/authorization/entity/usuario-rol.entity'
import { Nivel_Gobierno} from '@/core/administracion/nivel_gobierno/entity/nivel_gobierno.entity'
import { Entidad} from '@/core/administracion/entidad/entity/entidad.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class entidad1611516017928 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      {      
        codigo_entidad: '901', 
        codigo_departamento: '1',
        nombre:'CHUQUISACA',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'      
      },
      {     
        codigo_entidad: '902', 
        codigo_departamento: '2',
        nombre:'LA PAZ',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'     
      },
      {      
        codigo_entidad: '903', 
        codigo_departamento: '3',
        nombre:'COCHABAMBA',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'      
      },  
      {       
        codigo_entidad: '904', 
        codigo_departamento: '4',
        nombre:'ORURO',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'       
      },  
      {      
        codigo_entidad: '905', 
        codigo_departamento: '5',
        nombre:'POTOSÍ',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'      
      },  
      {      
        codigo_entidad: '906', 
        codigo_departamento: '6',
        nombre:'TARIJA',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'      
      },  
      {       
        codigo_entidad: '907', 
        codigo_departamento: '7',
        nombre:'SANTA CRUZ',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'       
      },
      {       
        codigo_entidad: '908', 
        codigo_departamento: '8',
        nombre:'BENI',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'        
      },  
      {        
        codigo_entidad: '909', 
        codigo_departamento: '9',
        nombre:'PANDO',
        coordenadas_geografica:'',
        nombre_gam:'',
        id_categoria:'1',
        id_nivelgobierno:'1',
        id_tipoentidad:'1'      
      },  
      {       
        codigo_entidad: '1101', 
        codigo_departamento: 'Chuquisaca',
        nombre:'1101 Gobierno Autónomo Municipal de Sucre',
        coordenadas_geografica:'',
        nombre_gam:'Sucre',
        id_categoria:'4',
        id_nivelgobierno:'2',
        id_tipoentidad:'2'       
      },  
      {    
        codigo_entidad: '1102', 
        codigo_departamento: 'Chuquisaca',
        nombre:'1102 Gobierno Autónomo Municipal de Yotala',
        coordenadas_geografica:'',
        nombre_gam:'Yotala',
        id_categoria:'2',
        id_nivelgobierno:'2',
        id_tipoentidad:'2' 
       
      },            
    ]
    const entidad = items.map((item) => {
      return new Entidad({
        codigoEntidad:item.codigo_entidad,
        codigoDepartamento:item.codigo_departamento,
        nombre: item.nombre,
        coordenadasGeograficas:item.coordenadas_geografica,
        nombreGam:item.nombre_gam,
        idCategoria:item.id_categoria,
        idNivelGobierno:item.id_nivelgobierno,
        idTipoEntidad:item.id_tipoentidad,
        estado: 'ACTIVO',
        transaccion: 'SEEDS',
        usuarioCreacion: USUARIO_SISTEMA,
      })
    })
    await queryRunner.manager.save(entidad)
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
