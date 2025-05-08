import { AuditoriaEntity } from '@/common/entity/auditoria.entity'
import dotenv from 'dotenv'
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { EntidadEstado } from '../constants'
import { Registro } from '@/application/variable/entity/registro.entity'
import { Autoridad } from './autoridad.entity'
dotenv.config()

@Entity({ name: 'entidad', schema: process.env.DB_SCHEMA_ENTIDAD })
export class Entidad extends AuditoriaEntity {
  @PrimaryGeneratedColumn({
    name: 'id',
    type: 'bigint',
    comment: 'Clave primaria de la tabla entidad',
  })
  id: string

  @Column({
    name: 'codigo_mefp',
    type: 'bigint',
    unique: true,
    comment: 'Codigo de la entidad segun clasificador MEFP',
  })
  codigoMefp: string

  @Column({
    name: 'nombre',
    type: 'varchar',
    nullable: false,
    comment: 'Nombre de la entidad',
  })
  nombre: string

  @Column({
    name: 'codigo_departamento',
    type: 'varchar',
    nullable: true,
    comment: 'Codigo del departamento al que pertenece',
  })
  codigoDepartamento?: string | null

  @Column({
    name: 'codigo_nivel',
    type: 'varchar',
    nullable: false,
    comment: 'Codigo que referencia el nivel de la entidad',
  })
  codigoNivel: string

  @Column({
    name: 'poblacion_actual',
    type: 'bigint',
    nullable: false,
    comment: 'Poblacion actual de la entidad (en base al censo)',
  })
  poblacionActual: number

  @Column({
    name: 'poblacion_anterior',
    type: 'bigint',
    nullable: true,
    comment: 'Poblacion anterior de la entidad (en base al anterior censo)',
  })
  poblacionAnterior: number

  @Column({
    name: 'progresion_poblacional',
    type: 'float',
    nullable: true,
    comment:
      'Progresion poblacional(en base a la poblacion actual y la poblacion anterior) representada en porcentaje ',
  })
  progresionPoblacional: number

  @Column({
    name: 'norma_basica',
    type: 'varchar',
    nullable: true,
    comment:
      'Norma basica de la entidad (carta organica para GAM y estatuto para los demas) ',
  })
  normaBasica: string

  @Column({
    name: 'coordenadas_geograficas',
    type: 'jsonb',
    nullable: true,
    comment: 'Coordenadas de la entidad',
  })
  coordenadasGeograficas?: number[][] | null

  @OneToMany(() => Registro, (registro) => registro.entidad)
  registros: Registro[]

  @OneToMany(() => Autoridad, (autoridad) => autoridad.entidad)
  autoridades: Autoridad[]

  constructor(data?: Partial<Entidad>) {
    super(data)
  }

  @BeforeInsert()
  insertarEstado() {
    this.estado = this.estado || EntidadEstado.ACTIVE
  }
  @BeforeInsert()
  @BeforeUpdate()
  actualizarDatosDemograficos() {
    if (
      this.poblacionActual &&
      this.poblacionAnterior &&
      this.poblacionActual !== undefined &&
      this.poblacionAnterior !== undefined
    ) {
      const actual: number = this.poblacionActual
      const anterior: number = this.poblacionAnterior
      if (anterior > 0) {
        this.progresionPoblacional = ((actual - anterior) / anterior) * 100
      } else if (anterior < 1 && actual > 0) {
        this.progresionPoblacional = 100
      } else {
        this.progresionPoblacional = 0
      }
      this.progresionPoblacional =
        Math.round(this.progresionPoblacional * 100) / 100
    }
  }
}
