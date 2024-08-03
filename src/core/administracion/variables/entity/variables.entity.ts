import { UtilService } from '@/common/lib/util.service'
import {
  BeforeInsert,
  Check,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import dotenv from 'dotenv'
import { VariablesEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { SubSector } from '../../sub_sector/entity/sub_sector.entity'

import { Grafico } from '../../grafico/entity/grafico.entity'
import { Items } from '../../items/entity/items.entity'
import { EntidadVariables } from '../../entidad_variables/entity/entidad-variables.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(VariablesEstado))
@Entity({ name: 'variables', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class Variables extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla variables',
  })
  id: string

  @Column({
    name: 'nombre',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre de la variable',
  })
  nombre: string

  @Column({
    name: 'nombre_corto',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre corto de la variable',
  })
  nombreCorto?: string | null

  @Column({
    name: 'posicion',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Posicion de variable',
  })
  posicion: string

  @Column({
    name: 'es_eliminado',
    type: 'boolean',
    nullable: true,
    comment: 'true si es eliminado, false no es eliminado ',
  })
  esEliminado?: boolean | null

  /*------------------Union con subsector--------------------- */
  @Column({
    name: 'id_subsector',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla subsector',
  })
  idSubsector: string

  @ManyToOne(() => SubSector, (sub_sector) => sub_sector.variables, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_subsector',
    referencedColumnName: 'id',
  })
  subsector: SubSector

  /*------------------Union con grafico--------------------- */
  @Column({
    name: 'id_grafico',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla grafico',
  })
  idGrafico: string

  @ManyToOne(() => Grafico, (grafico) => grafico.variables, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_grafico',
    referencedColumnName: 'id',
  })
  graficos: Grafico

  /*------------------Union con grafico tipo PDF --------------------- */
  @Column({
    name: 'id_grafico_pdf',
    type: 'bigint',
    nullable: true,
    comment: 'clave foránea que referencia la tabla grafico para reporte PDF',
  })
  idGraficoPdf: string

  @ManyToOne(() => Grafico, (grafico) => grafico.variablesPdf, {
    nullable: true,
  })
  @JoinColumn({
    name: 'id_grafico_pdf',
    referencedColumnName: 'id',
  })
  graficoPdf: Grafico

  @OneToMany(() => Items, (items) => items.variables)
  items: Items[]

  @OneToMany(
    () => EntidadVariables,
    (entidadVariables) => entidadVariables.variables
  )
  entidadVariables: EntidadVariables[]

  /*Codigos para la llave foranea */

  constructor(data?: Partial<Variables>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || VariablesEstado.ACTIVE
  }
}
