import { UtilService } from '@/common/lib/util.service'
import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import dotenv from 'dotenv'
import { DatosItemsEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'

import { Entidad } from '../../entidad/entity/entidad.entity'

import { Items } from '../../items/entity/items.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(DatosItemsEstado))
@Entity({
  name: 'datos_items',
  schema: process.env.DB_SCHEMA_ADMINISTRACION,
})
export class DatosItems extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla datos items',
  })
  id: string

  @Column({
    name: 'valor',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Valor',
  })
  valor: string

  /*------------------Union con entidad--------------------- */
  @Column({
    name: 'id_entidad',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla entidad',
  })
  idEntidad: string

  @ManyToOne(() => Entidad, (entidad) => entidad.datosItems, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_entidad',
    referencedColumnName: 'id',
  })
  entidad: Entidad

  /*------------------Union con Items --------------------- */
  @Column({
    name: 'id_items',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla items',
  })
  idItems: string

  @ManyToOne(() => Items, (items) => items.datosItems, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_items',
    referencedColumnName: 'id',
  })
  items: Items

  /*Codigos para la llave foranea */

  constructor(data?: Partial<DatosItems>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || DatosItemsEstado.ACTIVE
  }
}
