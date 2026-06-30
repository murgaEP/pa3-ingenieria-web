CREATE DATABASE IF NOT EXISTS universidad_xyz;

USE universidad_xyz;

DROP TABLE IF EXISTS estudiantes;
DROP TABLE IF EXISTS cursos;

CREATE TABLE estudiantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL,
    carrera VARCHAR(100) NOT NULL
);

CREATE TABLE cursos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    creditos INT NOT NULL,
    docente VARCHAR(100) NOT NULL
);

INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera)
VALUES
('E001', 'Juan', 'Perez', 'juan.perez@universidad.edu', 'Ingenieria de Sistemas'),
('E002', 'Maria', 'Lopez', 'maria.lopez@universidad.edu', 'Administracion'),
('E003', 'Carlos', 'Ramirez', 'carlos.ramirez@universidad.edu', 'Ingenieria Industrial');

INSERT INTO cursos (codigo, nombre, creditos, docente)
VALUES
('C001', 'Ingenieria Web', 4, 'Carlos Ramirez'),
('C002', 'Base de Datos', 3, 'Ana Torres'),
('C003', 'Programacion Backend', 4, 'Luis Fernandez');

SELECT * FROM estudiantes;
SELECT * FROM cursos;