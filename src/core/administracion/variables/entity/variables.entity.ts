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
import { DatosVariables } from '../../datos_variables/entity/datos_variables.entity'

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
    name: 'unidad_medida',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre de la unidad de medida',
  })
  unidadMedida: string

  @Column({
    name: 'nombre_corto',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre corto de la variable',
  })
  nombreCorto?: string | null

  @Column({
    name: 'color',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Color de variable',
  })
  color: string

  @Column({
    name: 'icono',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Icono del subsector',
  })
  icono?: string | null

  @Column({
    name: 'tipo_variable',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'tipo de variable',
  })
  tipoVariable: string

  @Column({
    name: 'posicion',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Posicion de variable',
  })
  posicion: string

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

  @OneToMany(
    () => DatosVariables,
    (datos_variables) => datos_variables.variable
  )
  datosVariables: DatosVariables[]
  /*Codigos para la llave foranea */

  constructor(data?: Partial<Variables>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || VariablesEstado.ACTIVE
  }
}
