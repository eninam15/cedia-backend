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
import { Entidad } from './entidad.entity'
import { AutoridadEstado } from '../constants'

dotenv.config()

@Entity({ name: 'autoridad', schema: process.env.DB_SCHEMA_ENTIDAD })
export class Autoridad extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    name: 'id',
    type: 'bigint',
    comment: 'Clave primaria de la tabla autoridad',
  })
  id: string

  @Column({
    name: 'id_entidad',
    type: 'bigint',
    nullable: false,
    comment: 'Clave foranea que hace referencia a la tabla entidad',
  })
  idEntidad: string

  @Column({
    name: 'genero',
    type: 'varchar',
    nullable: false,
    comment: 'Genero de la autoridad',
  })
  genero: string

  @Column({
    name: 'organizacion_politica',
    type: 'varchar',
    nullable: false,
    comment: 'Organizacion politica a la que pertenece la autoridad',
  })
  organizacionPolitica: string

  @Column({
    name: 'nombre',
    type: 'varchar',
    nullable: false,
    comment: 'Nombre completo de la autoridad',
  })
  nombre: string

  @Column({
    name: 'votacion',
    type: 'float',
    nullable: false,
    comment: 'Votacion de la autoridad representada en porcentaje',
  })
  votacion: string

  @ManyToOne(() => Entidad, (entidad) => entidad.autoridades, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_entidad',
    referencedColumnName: 'id',
  })
  entidad: Entidad
  constructor(data?: Partial<Autoridad>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || AutoridadEstado.ACTIVE
  }
}
