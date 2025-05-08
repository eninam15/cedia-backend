import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import dotenv from 'dotenv'
import { Sector } from './sector.entity'
import { SubsectorEstado } from '../constants'
import { Visualizacion } from './visualizacion.entity'
import { Variable } from '@/application/variable/entity/variable.entity'

dotenv.config()
@Entity({ name: 'subsector', schema: process.env.DB_SCHEMA_SECTOR })
export class Subsector extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    name: 'id',
    type: 'bigint',
    comment: 'Clave primaria de la tabla subsector',
  })
  id: string

  @Column({
    name: 'nombre',
    type: 'varchar',
    length: 100,
    nullable: false,
    comment: 'Nombre del subsector',
  })
  nombre: string

  @Column({
    name: 'icono',
    type: 'varchar',
    nullable: false,
    comment: 'icono del Subsector',
  })
  icono: string

  @Column({
    name: 'id_sector',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla de Sector',
  })
  idSector: string

  @ManyToOne(() => Sector, (sector) => sector.subsectores, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_sector',
    referencedColumnName: 'id',
  })
  sector: Sector

  @OneToMany(() => Visualizacion, (visualizacion) => visualizacion.subsector)
  visualizaciones: Visualizacion[]

  @OneToMany(() => Variable, (variable) => variable.subsector)
  variables: Variable[]

  constructor(data?: Partial<Subsector>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || SubsectorEstado.ACTIVE
  }
  s
}
