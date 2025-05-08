import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import {
  BeforeInsert,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import dotenv from 'dotenv'
import { SectorEstado } from '../constants'
import { Subsector } from './subsector.entity'

dotenv.config()

@Entity({ name: 'sector', schema: process.env.DB_SCHEMA_SECTOR })
export class Sector extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla Sector',
  })
  id: string

  @Column({
    name: 'nombre',
    type: 'varchar',
    length: 100,
    nullable: false,
    comment: 'nombre del sector',
  })
  nombre: string

  @Column({
    name: 'color_primario',
    type: 'varchar',
    length: 7,
    nullable: false,
    comment: 'Color para el sector',
  })
  colorPrimario: string

  @Column({
    name: 'color_secundario',
    type: 'varchar',
    length: 7,
    nullable: false,
    comment: 'Color para los subsectores',
  })
  colorSecundario: string

  @Column({
    name: 'color_terciario',
    type: 'varchar',
    length: 7,
    nullable: false,
    comment: 'Color para las variables',
  })
  colorTerciario: string

  @OneToMany(() => Subsector, (subsector) => subsector.sector)
  subsectores: Subsector[]

  constructor(data?: Partial<Sector>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || SectorEstado.ACTIVE
  }
}
