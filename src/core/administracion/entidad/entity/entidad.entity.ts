import { UtilService } from '@/common/lib/util.service'
import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { Categoria_Entidad } from '../../categoria_entidad/entity/categoria_entidad.entity'
import { Nivel_Gobierno } from '../../nivel_gobierno/entity/nivel_gobierno.entity'
import dotenv from 'dotenv'
import { EntidadEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { UsuarioRol } from '@/core/authorization/entity/usuario-rol.entity'
import { EntidadVariables } from '../../entidad_variables/entity/entidad-variables.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(EntidadEstado))
@Entity({ name: 'entidad', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class Entidad extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla entidad',
  })
  id: string

  @Column({
    name: 'codigo_entidad',
    length: 100,
    type: 'varchar',
    nullable: true,
    comment: 'Codigo de la entidad, dato ingresado por el usuario',
  })
  codigoEntidad: string

  @Column({
    name: 'codigo_departamento',
    length: 255,
    type: 'varchar',
    nullable: true,
    comment:
      'Codigo del departamento (si fuese), descripcion de departamento para otras entidades',
  })
  codigoDepartamento: string

  @Column({
    name: 'nombre',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre de la entidad',
  })
  nombre: string

  @Column({
    name: 'coordenadas_geografica',
    type: 'jsonb',
    nullable: true,
    comment: 'Coordenadas de la entidad para la ubicacion',
  })
  coordenadasGeograficas?: number[][] | null

  @Column({
    name: 'nombre_gam',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre del gobierno autonomo a donde pertenece la entidad',
  })
  nombreGam?: string | null
  @Column({
    name: 'es_eliminado',
    type: 'boolean',
    nullable: true,
    comment: 'true si es eliminado, false no es eliminado ',
  })
  esEliminado?: boolean | null
  /*------------------Union con categoria--------------------- */
  @Column({
    name: 'id_categoria',
    type: 'bigint',
    nullable: true,
    comment: 'clave  que referencia la tabla de categoria',
  })
  idCategoria: string | null

  @ManyToOne(() => Categoria_Entidad, (categoria) => categoria.entidades, {
    nullable: true,
  })
   @JoinColumn({
     name: 'id_categoria',
     referencedColumnName: 'id',
   })
  categoria: Categoria_Entidad | null
  /*----------------Union con Nivel de gobierno------------------ */
  @Column({
    name: 'id_nivelgobierno',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla de nivel_gobierno',
  })
  idNivelGobierno: string

  @ManyToOne(() => Nivel_Gobierno, (nivelGobierno) => nivelGobierno.entidades, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_nivelgobierno',
    referencedColumnName: 'id',
  })
  nivelGobierno: Nivel_Gobierno
  /*----------------Union con Tipo entidad------------------ */

  @OneToMany(() => EntidadVariables, (entidad_variables) => entidad_variables.entidad)
  entidadVariables: EntidadVariables[]

  /*Codigos para la llave foranea */

  constructor(data?: Partial<Entidad>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || EntidadEstado.ACTIVE
  }
}
