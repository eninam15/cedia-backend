import { Modulo, Propiedades } from '@/core/authorization/entity/modulo.entity'
import { MigrationInterface, QueryRunner } from 'typeorm'
import { USUARIO_SISTEMA } from '@/common/constants'

export class modulo1611497480901 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const items = [
      // MENU SECCION PRINCIPAL
      {
        nombre: 'Principal',
        url: '/principal',
        label: 'Principal',
        propiedades: {
          descripcion: 'Sección principal',
          orden: 1,
        },
        subMenus: [
          {
            nombre: 'inicio',
            url: '/admin/home',
            label: 'Inicio',
            propiedades: {
              icono: 'home',
              descripcion:
                'Vista de bienvenida con características del sistema',
              orden: 1,
            },
          },
          {
            nombre: 'perfil',
            url: '/admin/perfil',
            label: 'Perfil',
            propiedades: {
              icono: 'person',
              descripcion:
                'Información del perfil de usuario que inicio sesión',
              orden: 2,
            },
          },
        ],
      },
      // MENU SECCION GESTION
      {
        nombre: 'Gestion',
        url: '/gestion',
        label: 'Gestion',
        propiedades: {
          descripcion: 'Sección gestiones',
          orden: 2,
        },
        subMenus: [
          {
            nombre: 'nivelDeGobierno',
            url: '/admin/nivelDeGobierno',
            label: 'Nivel de Gobierno',
            propiedades: {
              icono: 'account_tree',
              descripcion: 'Vista de niveles de gobierno',
              orden: 1,
            },
          },
          {
            nombre: 'entidad',
            url: '/admin/entidad',
            label: 'Entidad',
            propiedades: {
              icono: 'create_new_folder',
              descripcion: 'Vista de entidades',
              orden: 2,
            },
          },
          {
            nombre: 'sector',
            url: '/admin/fichas',
            label: 'Sector (Ficha)',
            propiedades: {
              icono: 'create_new_folder',
              descripcion: 'Vista de Fichas',
              orden: 3,
            },
          },
          {
            nombre: 'subsector',
            url: '/admin/subsector',
            label: 'Sub Sector',
            propiedades: {
              icono: 'create_new_folder',
              descripcion: 'Vista de Sub sectores',
              orden: 4,
            },
          },
          {
            nombre: 'variables',
            url: '/admin/variables',
            label: 'Variables',
            propiedades: {
              icono: 'create_new_folder',
              descripcion: 'Vista de Variables',
              orden: 5,
            },
          },
          {
            nombre: 'items',
            url: '/admin/items',
            label: 'Items',
            propiedades: {
              icono: 'create_new_folder',
              descripcion: 'Vista de Items',
              orden: 6,
            },
          },
        ],
      },

      // MENU SECCION CONFIGURACIONES
      {
        nombre: 'configuraciones',
        url: '/configuraciones',
        label: 'Configuración',
        propiedades: {
          descripcion: 'Sección de configuraciones',
          orden: 3,
        },
        subMenus: [
          {
            nombre: 'usuarios',
            url: '/admin/usuarios',
            label: 'Usuarios',
            propiedades: {
              icono: 'manage_accounts',
              descripcion: 'Control de usuarios del sistema',
              orden: 1,
            },
          },
          {
            nombre: 'parametros',
            url: '/admin/parametros',
            label: 'Parámetros',
            propiedades: {
              icono: 'tune',
              descripcion: 'Parámetros generales del sistema',
              orden: 2,
            },
          },
          {
            nombre: 'modulos',
            url: '/admin/modulos',
            label: 'Módulos',
            propiedades: {
              icono: 'widgets',
              descripcion: 'Gestión de módulos',
              orden: 3,
            },
          },
          {
            nombre: 'politicas',
            url: '/admin/politicas',
            label: 'Políticas',
            propiedades: {
              icono: 'verified_user',
              descripcion: 'Control de permisos para los usuarios',
              orden: 4,
            },
          },
          {
            nombre: 'rol',
            url: '/admin/roles',
            label: 'Roles',
            propiedades: {
              icono: 'admin_panel_settings',
              descripcion: 'Control de roles para los usuarios',
              orden: 5,
            },
          },
        ],
      },
      // MENU SECCION GESTION DATOS
      {
        nombre: 'Gestion Datos',
        url: '/geationDatos',
        label: 'Gestio Datos',
        propiedades: {
          descripcion: 'Sección de Gestion de Datos',
          orden: 4,
        },
        subMenus: [
          {
            nombre: 'cargaDatos',
            url: '/admin/cargaDatos',
            label: 'Carga de Datos',
            propiedades: {
              icono: 'backup',
              descripcion: 'Control carga de datos',
              orden: 1,
            },
          }, 
          
        ],
      },

    ]

    for (const item of items) {
      const propiedades: Propiedades = {
        orden: item.propiedades.orden,
        descripcion: item.propiedades.descripcion,
      }
      const modulo = await queryRunner.manager.save(
        new Modulo({
          nombre: item.nombre,
          url: item.url,
          label: item.label,
          propiedades: propiedades,
          estado: 'ACTIVO',
          transaccion: 'SEEDS',
          usuarioCreacion: USUARIO_SISTEMA,
        })
      )

      for (const subMenu of item.subMenus) {
        const propiedad: Propiedades = {
          icono: subMenu.propiedades.icono,
          descripcion: subMenu.propiedades.descripcion,
          orden: subMenu.propiedades.orden,
        }
        await queryRunner.manager.save(
          new Modulo({
            nombre: subMenu.nombre,
            url: subMenu.url,
            label: subMenu.label,
            idModulo: modulo.id,
            propiedades: propiedad,
            estado: 'ACTIVO',
            transaccion: 'SEEDS',
            usuarioCreacion: USUARIO_SISTEMA,
          })
        )
      }
    }
  }

  /* eslint-disable */
  public async down(queryRunner: QueryRunner): Promise<void> {}
}
