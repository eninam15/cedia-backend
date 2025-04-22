-- eliminamos la base actual (si existe)
DROP DATABASE IF EXISTS databaseadmin_db;

-- creamos la nueva base
CREATE DATABASE databaseadmin_db ENCODING 'UTF-8';

-- configuramos la zona horaria (solo es necesario si utilizamos docker)
ALTER ROLE postgres SET TIMEZONE TO 'America/La_Paz';

-- nos conectamos a la nueva base
\c databaseadmin_db;

-- creamos los esquemas correspondientes
CREATE SCHEMA proyecto;
CREATE SCHEMA usuarios;
CREATE SCHEMA parametricas;
CREATE SCHEMA administracion;

CREATE SCHEMA sector;
CREATE SCHEMA variable;
CREATE SCHEMA entidad;