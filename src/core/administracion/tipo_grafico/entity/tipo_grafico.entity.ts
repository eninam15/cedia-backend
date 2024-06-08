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
import { TipoGraficoEstado } from '../constant'
import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import { Sector } from '../../sector/entity/sector.entity'
import { Grafico } from '../../grafico/entity/grafico.entity'

dotenv.config()
@Check(UtilService.buildStatusCheck(TipoGraficoEstado))
@Entity({ name: 'tipo_grafico', schema: process.env.DB_SCHEMA_ADMINISTRACION })
export class TipoGrafico extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    type: 'bigint',
    name: 'id',
    comment: 'Clave primaria de la tabla tipo_grafico',
  })
  id: string

  @Column({
    name: 'descripcion',
    length: 100,
    type: 'varchar',
    nullable: true,
    comment: 'descripcion del tipo grafico',
  })
  descripcion: string

  @Column({
    name: 'nombre',
    length: 100,
    type: 'varchar',
    nullable: true,
    comment: 'nombre del tipo grafico',
  })
  nombre: string


  @OneToMany(() => Grafico, (grafico) => grafico.tipoGrafico)
  graficos: Grafico[]

  constructor(data?: Partial<TipoGrafico>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || TipoGraficoEstado.ACTIVE
  }
}
