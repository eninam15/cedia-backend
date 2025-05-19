import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import dotenv from 'dotenv'
import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { Registro } from './registro.entity'
import { SubvariableEstado } from '../constants'
import { Variable } from './variable.entity'

dotenv.config()

@Entity({ name: 'subvariable', schema: process.env.DB_SCHEMA_VARIABLE })
export class Subvariable extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    name: 'id',
    type: 'bigint',
    comment: 'Clave primaria de la tabla SubVariable',
  })
  id: string

  @Column({
    name: 'nombre',
    type: 'varchar',
    length: 100,
    nullable: false,
    comment: 'Nombre del SubVariable',
  })
  nombre: string

  @Column({
    name: 'id_variable',
    type: 'bigint',
    nullable: false,
    comment: 'Llave foranea referencia a la variable',
  })
  idVariable: string

  @Column({
    name: 'codigo_tipo',
    type: 'varchar',
    nullable: false,
    comment: 'Codigo de tipo de dato que usara esta subvariable',
  })
  codigoTipo: string

  @Column({
    name: 'agrupador',
    type: 'boolean',
    nullable: false,
    default: false,
    comment: 'Marca si esta Subvariable agrupa otras Subvariables',
  })
  agrupador: boolean

  @Column({
    name: 'cruce_variable',
    type: 'boolean',
    nullable: false,
    default: false,
    comment: 'Marca si esta subvariable tendra un cruce de Variable',
  })
  cruceVariable: boolean

  @OneToMany(() => Registro, (registro) => registro.subvariable)
  registros: Registro[]

  @ManyToOne(() => Variable, (variable) => variable.subvariables, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_variable',
    referencedColumnName: 'id',
  })
  variable: Variable

  constructor(data?: Partial<Subvariable>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || SubvariableEstado.ACTIVE
  }
}
