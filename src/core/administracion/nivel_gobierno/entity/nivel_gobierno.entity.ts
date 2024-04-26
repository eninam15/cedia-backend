import { UtilService } from '@/common/lib/util.service'
import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'

import { NivelGobiernoEstado } from '../constant'
import dotenv from 'dotenv'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { Entidad } from '../../entidad/entity/entidad.entity'

import { NivelGobiernoSector } from '../../nivel_gobierno_sector/entity/nivel_gobierno_sector.entity'

dotenv.config()

@Entity({ name: 'nivel_gobierno', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class Nivel_Gobierno extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla nivel_gobierno',
  })
  id: string

  @Column({
    name: 'nombre',
    length: 200,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre del nivel de gobierno',
  })
  nombre?: string | null

  @Column({
    name: 'nombre_corto',
    type: 'varchar',
    length: 100,
    nullable: true,
    comment: 'Nombre corto del nivel de gobierno',
  })
  nombreCorto?: string | null

  @OneToMany(() => Entidad, (entidad) => entidad.nivelGobierno)
  entidades: Entidad[]

  @OneToMany(() => NivelGobiernoSector, (nivelGobiernoSector) => nivelGobiernoSector.nivelGobierno)
  nivelGobiernoSectores: NivelGobiernoSector[]


  constructor(data?: Partial<Nivel_Gobierno>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || NivelGobiernoEstado.ACTIVE
  }
}
