import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToMany,
  BeforeInsert,
  Check,
} from 'typeorm'
import dotenv from 'dotenv'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { Items } from '../../items/entity/items.entity'
import { TipoDatoEstado } from '../constant'
import { UtilService } from '@/common/lib/util.service'

dotenv.config()
@Check(UtilService.buildStatusCheck(TipoDatoEstado))
@Entity({ name: 'tipo_dato', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class TipoDato extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla tipo_dato',
  })
  id: string

  @Column({
    name: 'nombre',
    length: 100,
    type: 'varchar',
    nullable: false,
    comment: 'Nombre del tipo de dato',
  })
  nombre: string

  @Column({
    name: 'descripcion',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Descripción del tipo de dato',
  })
  descripcion: string

  @Column({
    name: 'es_eliminado',
    type: 'boolean',
    nullable: true,
    comment: 'true si es eliminado, false no es eliminado ',
  })
  esEliminado?: boolean | null

  @OneToMany(() => Items, (items) => items.tipoDato)
  items: Items[]

  constructor(data?: Partial<TipoDato>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || TipoDatoEstado.ACTIVE
  }
}
