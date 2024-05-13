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
import { GraficoEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { Sector } from '../../sector/entity/sector.entity'
import { Variables } from '../../variables/entity/variables.entity'
import { TipoGrafico } from '../../tipo_grafico/entity/tipo_grafico.entity'
import { SubSector } from '../../sub_sector/entity/sub_sector.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(GraficoEstado))
@Entity({ name: 'grafico', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class Grafico extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla grafico',
  })
  id: string

  @Column({
    name: 'titulo',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'titulo del grafico',
  })
  titulo: string

  @Column({
    name: 'color_fondo_titulo',
    length: 300,
    type: 'varchar',
    nullable: true,
    comment: 'color_fondo_titulo',
  })
  colorFondoTitulo?: string | null

  @Column({
    name: 'ancho',
    length: 5,
    type: 'varchar',
    nullable: true,
    comment: 'ancho del grafico',
  })
  ancho?: string | null

  @Column({
    name: 'es_eliminado',
    type: 'boolean',
    nullable: true,
    comment: 'true identifica si es eliminado, false no es eliminado ',
  })
  esEliminado?: boolean | null

  /*------------------Union con tipo grafico--------------------- */
  @Column({
    name: 'id_tipografico',
    type: 'bigint',
    nullable: false,
    comment: 'clave foránea que referencia la tabla de tipografico',
  })
  idTipoGrafico: string

  @ManyToOne(() => TipoGrafico, (tipoGrafico) => tipoGrafico.graficos, {
    nullable: false,
  })
  @JoinColumn({
    name: 'id_tipografico',
    referencedColumnName: 'id',
  })
  tipoGrafico: TipoGrafico
  /*Codigos para la llave foranea */

  @OneToMany(() => Variables, (variable) => variable.graficos)
  variables: Variables[]

  constructor(data?: Partial<Grafico>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || GraficoEstado.ACTIVE
  }
}
