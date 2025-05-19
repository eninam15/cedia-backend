import { Subsector } from '@/application/sector/entity/subsector.entity'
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
import { VariablesEstado } from '@/core/administracion/variables/constant'
import { Subvariable } from './subvariable.entity'

dotenv.config()

@Entity({ name: 'variable', schema: process.env.DB_SCHEMA_VARIABLE })
export class Variable extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla Variable',
  })
  id: string
  @Column({
    name: 'nombre',
    type: 'varchar',
    length: 100,
    nullable: false,
    comment: 'Nombre de la variable',
  })
  nombre: string

  @Column({
    name: 'codigo_grafica',
    type: 'varchar',
    nullable: false,
    comment: 'Codigo que referencia la grafica',
  })
  codigoGrafica: string

  @Column({
    name: 'descripcion',
    length: 300,
    type: 'varchar',
    comment: 'Descripcion de la grafica',
  })
  descripcion: string

  @Column({
    name: 'dimension',
    type: 'varchar',
    nullable: false,
    comment: 'Dimension para los pdfs',
  })
  dimension: string

  @Column({
    name: 'id_subsector',
    type: 'bigint',
    nullable: false,
    comment: 'Llave foranea referencia al subsector',
  })
  idSubsector: string

  @ManyToOne(() => Subsector, (sector) => sector.variables, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_subsector',
    referencedColumnName: 'id',
  })
  subsector: Subsector

  @OneToMany(() => Subvariable, (subvariable) => subvariable.variable)
  subvariables: Subvariable[]

  constructor(data?: Partial<Variable>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || VariablesEstado.ACTIVE
  }
}
