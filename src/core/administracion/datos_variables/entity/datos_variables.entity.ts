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
import { DatosVariablesEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { SubSector } from '../../sub_sector/entity/sub_sector.entity'
import { Entidad } from '../../entidad/entity/entidad.entity'
import { Variables } from '../../variables/entity/variables.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(DatosVariablesEstado))
@Entity({
  name: 'datos_variables',
  schema: process.env.DB_SCHEMA_ADMINISTRACION,
})
export class DatosVariables extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla datos variables',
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

  @ManyToOne(() => Entidad, (entidad) => entidad.datosVariables, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_entidad',
    referencedColumnName: 'id',
  })
  entidad: Entidad

  /*------------------Union con variables--------------------- */
  @Column({
    name: 'id_variable',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla variables',
  })
  idVariable: string

  @ManyToOne(() => Variables, (variable) => variable.datosVariables, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_variable',
    referencedColumnName: 'id',
  })
  variable: Variables

  /*Codigos para la llave foranea */

  constructor(data?: Partial<DatosVariables>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || DatosVariablesEstado.ACTIVE
  }
}
