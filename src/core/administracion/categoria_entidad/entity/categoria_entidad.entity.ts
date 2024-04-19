import { UtilService } from '@/common/lib/util.service'
import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'

import { CategoriaEntidadEstado } from '../constant'
import dotenv from 'dotenv'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'

dotenv.config()

@Entity({ name: 'categoria_entidad', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class Categoria_Entidad extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla categoria_entidad',
  })
  id: string

  @Column({
    name: 'nombre',
    length: 200,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre de la categoria ',
  })
  nombre?: string | null

  constructor(data?: Partial<Categoria_Entidad>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || CategoriaEntidadEstado.ACTIVE
  }
}
