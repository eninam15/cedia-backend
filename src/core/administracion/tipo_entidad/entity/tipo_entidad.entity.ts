import { UtilService } from '@/common/lib/util.service'
import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'

import { TipoEntidadEstado } from '../constant'
import dotenv from 'dotenv'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { Entidad } from '../../entidad/entity/entidad.entity'

dotenv.config()

@Entity({ name: 'tipo_entidad', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class Tipo_Entidad extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla tipo_entidad',
  })
  id: string

  @Column({
    name: 'nombre',
    length: 200,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre del tipo ',
  })
  nombre?: string | null

  @OneToMany(() => Entidad, (entidad) => entidad.tipoEntidad)
  entidades: Entidad[]

  constructor(data?: Partial<Tipo_Entidad>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || TipoEntidadEstado.ACTIVE
  }
}
