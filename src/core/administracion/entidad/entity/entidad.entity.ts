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
import { Tipo_Entidad } from '../../tipo_entidad/entity/tipo_entidad.entity'
import dotenv from 'dotenv'
import { EntidadEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { UsuarioRol } from '@/core/authorization/entity/usuario-rol.entity'
import { DatosVariables } from '../../datos_variables/entity/datos_variables.entity'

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
  /*------------------Union con categoria--------------------- */
  @Column({
    name: 'id_categoria',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla de categoria',
  })
  idCategoria: string

  @ManyToOne(() => Categoria_Entidad, (categoria) => categoria.entidades, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_categoria',
    referencedColumnName: 'id',
  })
  categoria: Categoria_Entidad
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
  @Column({
    name: 'id_tipoentidad',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla de tipo_entidad',
  })
  idTipoEntidad: string

  @ManyToOne(() => Tipo_Entidad, (tipoEntidad) => tipoEntidad.entidades, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_tipoentidad',
    referencedColumnName: 'id',
  })
  tipoEntidad: Tipo_Entidad

  @OneToMany(() => DatosVariables, (datos_variables) => datos_variables.entidad)
  datosVariables: DatosVariables[]

  /*Codigos para la llave foranea */

  constructor(data?: Partial<Entidad>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || EntidadEstado.ACTIVE
  }
}
