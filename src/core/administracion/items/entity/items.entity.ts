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
import { ItemsEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'

import { Variables } from '../../variables/entity/variables.entity'
import { TipoDato } from '../../tipo_dato/entity/tipo_dato.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(ItemsEstado))
@Entity({ name: 'items', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class Items extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla items',
  })
  id: string

  @Column({
    name: 'nombre',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre del items',
  })
  nombre: string

  @Column({
    name: 'nombre_corto',
    length: 100,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre corto del items',
  })
  nombreCorto: string

  @Column({
    name: 'color',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Color del items',
  })
  color: string

  @Column({
    name: 'icono',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Icono del items',
  })
  icono?: string | null

  @Column({
    name: 'posicion',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Posicion del items',
  })
  posicion: string

  @Column({
    name: 'es_eliminado',
    type: 'boolean',
    nullable: true,
    comment: 'true si es eliminado, false no es eliminado ',
  })
  esEliminado?: boolean | null

  @Column({
    name: 'es_agrupador',
    type: 'boolean',
    nullable: true,
    comment: 'true si es agrupador, false no es agrupador ',
  })
  esAgrupador?: boolean | null

  @Column({
    name: 'cruce_variable',
    type: 'boolean',
    nullable: true,
    comment: 'Indica si el item estara visible en cruce de variable',
  })
  cruceVariable?: boolean | null

  /*------------------Union con variable --------------------- */
  @Column({
    name: 'id_variable',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla variables',
  })
  idVariable: string

  @ManyToOne(() => Variables, (variable) => variable.items, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_variable',
    referencedColumnName: 'id',
  })
  variables: Variables

  @Column({
    name: 'id_tipo_dato',
    type: 'bigint',
    nullable: true,
    comment: 'Clave foránea que referencia la tabla tipo_dato',
  })
  idTipoDato: string

  @ManyToOne(() => TipoDato, (tipoDato) => tipoDato.items, {
    nullable: true,
  })
  @JoinColumn({
    name: 'id_tipo_dato',
    referencedColumnName: 'id',
  })
  tipoDato: TipoDato

  /*Codigos para la llave foranea */

  constructor(data?: Partial<Items>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || ItemsEstado.ACTIVE
  }
}
