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
import { ENtidadVariablesEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'

import { Entidad } from '../../entidad/entity/entidad.entity'

//import { Items } from '../../items/entity/items.entity'
import { Variables } from '../../variables/entity/variables.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(ENtidadVariablesEstado))
@Entity({
  name: 'entidad_variables',
  schema: process.env.DB_SCHEMA_ADMINISTRACION,
})
export class EntidadVariables extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla ',
  })
  id: string

  @Column({
    name: 'dato_registro',
    type: 'jsonb',
    nullable: true,
    comment: 'Valor',
  })
  datoRegistro?: Record<string, any> | null

  @Column({
    name: 'es_eliminado',
    type: 'boolean',
    nullable: true,
    comment: 'true si es eliminado, false si no esta eliminado',
  })
  esEliminado?: boolean | null

  /*------------------Union con entidad--------------------- */
  @Column({
    name: 'id_entidad',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla entidad',
  })
  idEntidad: string

  @ManyToOne(() => Entidad, (entidad) => entidad.entidadVariables, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_entidad',
    referencedColumnName: 'id',
  })
  entidad: Entidad

  /*------------------Union con variables --------------------- */
  @Column({
    name: 'id_variable',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla variables',
  })
  idVariable: string

  @ManyToOne(() => Variables, (variables) => variables.entidadVariables, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_variable',
    referencedColumnName: 'id',
  })
  variables: Variables

  /*Codigos para la llave foranea */

  constructor(data?: Partial<EntidadVariables>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || ENtidadVariablesEstado.ACTIVE
  }
}
