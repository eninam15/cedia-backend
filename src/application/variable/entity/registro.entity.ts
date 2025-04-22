import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import dotenv from 'dotenv'
import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { Variable } from './variable.entity'
import { Subvariable } from './subvariable.entity'
import { RegistroEstado } from '../constants'
import { Entidad } from '@/application/entidad/entity/entidad.entity'
dotenv.config()

@Entity({ name: 'registro', schema: process.env.DB_SCHEMA_VARIABLE })
export class Registro extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    name: 'id',
    type: 'bigint',
    comment: 'Clave primaria de la tabla subsector',
  })
  id: string

  @Column({
    name: 'id_variable',
    type: 'bigint',
    nullable: false,
    comment: 'Clave foranea que hace referencia la tabla Variable',
  })
  idVariable: string

  @Column({
    name: 'id_subvariable',
    type: 'bigint',
    nullable: false,
    comment: 'Clave foranea que hace referencia la tabla Subvariable',
  })
  idSubvariable: string

  @Column({
    name: 'id_entidad',
    type: 'bigint',
    nullable: false,
    comment: 'Clave foranea que hace referencia la tabla Subvariable',
  })
  idEntidad: string

  @Column({
    name: 'valor',
    type: 'varchar',
    nullable: false,
    comment: 'Valor que almacena los datos de las graficas',
  })
  valor: string

  @ManyToOne(() => Variable, (variable) => variable.registros, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_variable',
    referencedColumnName: 'id',
  })
  variable: Variable

  @ManyToOne(() => Subvariable, (subvariable) => subvariable.registros, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_subvariable',
    referencedColumnName: 'id',
  })
  subvariable: Subvariable

  @ManyToOne(() => Entidad, (entidad) => entidad.registros, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_entidad',
    referencedColumnName: 'id',
  })
  entidad: Entidad

  constructor(data?: Partial<Registro>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || RegistroEstado.ACTIVE
  }
}
