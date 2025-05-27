import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import dotenv from 'dotenv'
import { Subsector } from './subsector.entity'
import { VisualizacionEstado } from '../constants'

dotenv.config()

@Entity({ name: 'visualizacion', schema: process.env.DB_SCHEMA_SECTOR })
export class Visualizacion extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla visualizacion',
  })
  id: string

  @Column({
    name: 'codigo_vista',
    type: 'varchar',
    nullable: false,
    comment: 'Codigo que referencia a la vista que tiene acceso',
  })
  codigoVista: string

  @Column({
    name: 'id_subsector',
    type: 'bigint',
    nullable: false,
    comment: 'clave foranea que referencia la tabla Subsector',
  })
  idSubsector: string

  @ManyToOne(() => Subsector, (subsector) => subsector.visualizaciones, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_subsector',
    referencedColumnName: 'id',
  })
  subsector: Subsector

  constructor(data?: Partial<Visualizacion>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || VisualizacionEstado.ACTIVE
  }
}
