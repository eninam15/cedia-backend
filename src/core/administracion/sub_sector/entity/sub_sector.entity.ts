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
import { SubSectorEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { Sector } from '../../sector/entity/sector.entity'
import { Variables } from '../../variables/entity/variables.entity'
import { Grafico } from '../../grafico/entity/grafico.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(SubSectorEstado))
@Entity({ name: 'sub_sector', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class SubSector extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla subsector',
  })
  id: string

  @Column({
    name: 'nombre',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre del subsector',
  })
  nombre: string

  @Column({
    name: 'nombre_corto',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Nombre corto del subsector',
  })
  nombreCorto?: string | null

  @Column({
    name: 'icono',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'Icono del subsector',
  })
  icono?: string | null

  @Column({
    name: 'es_eliminado',
    type: 'boolean',
    nullable: true,
    comment: 'true identifica si es eliminado, false no es eliminado ',
  })
  esEliminado?: boolean | null

  /*------------------Union con sector--------------------- */
  @Column({
    name: 'id_sector',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla de sector',
  })
  idSector: string

  @ManyToOne(() => Sector, (sector) => sector.subSector, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_sector',
    referencedColumnName: 'id',
  })
  sector: Sector

  @OneToMany(() => Variables, (variable) => variable.subsector)
  variables: Variables[]
  /*Codigos para la llave foranea */

  /*------------------Union con grafico--------------------- */
  @Column({
    name: 'id_grafico',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla de grafico',
  })
  idGrafico: string
  @ManyToOne(() => Grafico, (grafico) => grafico.subsectores, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_grafico',
    referencedColumnName: 'id',
  })
  grafico: Grafico



  constructor(data?: Partial<SubSector>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || SubSectorEstado.ACTIVE
  }
}
