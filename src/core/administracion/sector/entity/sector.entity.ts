import { UtilService } from '@/common/lib/util.service'
import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'

import { SectorEstado } from '../constant'
import dotenv from 'dotenv'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { SubSector } from '../../sub_sector/entity/sub_sector.entity'

import { NivelGobiernoSector } from '../../nivel_gobierno_sector/entity/nivel_gobierno_sector.entity'

dotenv.config()

@Entity({ name: 'sector', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class Sector extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla sector',
  })
  id: string

  @Column({
    name: 'codigo_sector',
    length: 200,
    type: 'varchar',
    nullable: true,
    comment: 'Codigo del sector ',
  })
  codigoSector?: string | null

  @Column({
    name: 'nombre',
    length: 200,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre del sector ',
  })
  nombre?: string | null

  @Column({
    name: 'nombre_corto',
    length: 200,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre corto del sector ',
  })
  nombreCorto?: string | null

  @Column({
    name: 'tipo_sector',
    length: 200,
    type: 'varchar',
    nullable: true,
    comment: 'tipo del sector ',
  })
  tipoSector?: string | null

  @Column({
    name: 'color_primario',
    length: 50,
    type: 'varchar',
    nullable: true,
    comment: 'color del sector ',
  })
  colorPrimario?: string | null

  @Column({
    name: 'es_eliminado',
    length: 10,
    type: 'varchar',
    nullable: true,
    comment: '1 identifica si es eliminado, 0 no es eliminado ',
  })
  esEliminado?: string | null

  @Column({
    name: 'fecha_inicio',
    type: 'date',
    nullable: true,
    comment: 'fecha de inicio del sector ',
  })
  fechaInicio?: string | null

  @Column({
    name: 'fecha_fin',
    type: 'date',
    nullable: true,
    comment: 'fecha de inicio del sector ',
  })
  fechaFin?: string | null

  @Column({
    name: 'color_secundario',
    length: 50,
    type: 'varchar',
    nullable: true,
    comment: 'color del sector ',
  })
  colorSecundario?: string | null

  @OneToMany(() => NivelGobiernoSector, (nivelGobiernoSector) => nivelGobiernoSector.nivelGobierno)
  nivelGobiernoSectores: NivelGobiernoSector[]

  constructor(data?: Partial<Sector>) {
    super(data)
  }
  @OneToMany(() => SubSector, (sub_sector) => sub_sector.sector)
  sectores: SubSector[]

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || SectorEstado.ACTIVE
  }
}
