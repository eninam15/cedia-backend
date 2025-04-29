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
    name: 'categoria',
    type: 'char',
    length: 1,
    nullable: false,
    comment: 'Codigo que referencia la categoria, rango de poblacion que tiene',
  })
  categoria: string

  @Column({
    name: 'poblacion',
    type: 'bigint',
    nullable: false,
    comment: 'Poblacion de la entidad',
  })
  poblacion: string

  @Column({
    name: 'superficie',
    type: 'float',
    nullable: false,
    comment: 'Superficie de la entidad representada en km2',
  })
  superficie: string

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
  //TODO: PREGUNTAR POR LOS RANGOS DE CADA POBLACION PARA LA CATEGORIA
  @BeforeInsert()
  @BeforeUpdate()
  setCategoriaSegunPoblacion() {
    const p = parseInt(this.poblacion)
    if (p < 5000) {
      this.categoria = 'A'
    } else if (p >= 5000 && p < 50000) {
      this.categoria = 'B'
    } else if (p >= 50000 && p < 200000) {
      this.categoria = 'C'
    } else {
      this.categoria = 'D'
    }
  }
}
