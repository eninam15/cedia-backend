import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'

import { SECTOR_ESTADO } from '../constant'
import dotenv from 'dotenv'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { SubSector } from '../../sub_sector/entity/sub_sector.entity'
import { UtilService } from '@/common/lib/util.service'

dotenv.config()
@Check(UtilService.buildStatusCheck(SECTOR_ESTADO))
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
    length: 5,
    type: 'varchar',
    nullable: false,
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
    name: 'color_primario',
    length: 50,
    type: 'varchar',
    nullable: true,
    comment: 'color del sector ',
  })
  colorPrimario?: string | null

  @Column({
    name: 'es_eliminado',
    type: 'boolean',
    nullable: true,
    comment: '1 identifica si es eliminado, 0 no es eliminado ',
  })
  esEliminado?: boolean | null

  @Column({
    name: 'fecha_inicio',
    type: 'date',
    nullable: true,
    comment: 'fecha de inicio del sector ',
  })
  fechaInicio?: Date | null

  @Column({
    name: 'fecha_fin',
    type: 'date',
    nullable: true,
    comment: 'fecha de inicio del sector ',
  })
  fechaFin?: Date | null

  @Column({
    name: 'color_secundario',
    length: 50,
    type: 'varchar',
    nullable: true,
    comment: 'color del sector ',
  })
  colorSecundario?: string | null

  @OneToMany(() => SubSector, (sub_sector) => sub_sector.sector)
  subSector: SubSector[]

  constructor(data?: Partial<Sector>) {
    super(data)
  }
  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || SECTOR_ESTADO.ACTIVE
  }
}
