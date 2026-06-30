# PA3 - Ingeniería Web

Proyecto backend basado en microservicios para la gestión académica de estudiantes y cursos de la Universidad Tecnológica XYZ.

Tecnologías utilizadas

- Node.js
- Express.js
- MySQL
- Git y GitHub
- Visual Studio Code
- Nodemon
- CORS
- Dotenv
Arquitectura del proyecto

El sistema está dividido en dos microservicios independientes:

- Microservicio de Estudiantes
- Microservicio de Cursos

Cada microservicio tiene su propio servidor, rutas, controladores y conexión a la base de datos.

Estructura del proyecto

```txt
pa3-ingenieria-web
├── estudiantes-service
│   ├── src
│   │   ├── config
│   │   │   └── db.js
│   │   ├── controllers
│   │   │   └── estudiantes.controller.js
│   │   ├── routes
│   │   │   └── estudiantes.routes.js
│   │   └── app.js
│   ├── .env
│   └── package.json
│
├── cursos-service
│   ├── src
│   │   ├── config
│   │   │   └── db.js
│   │   ├── controllers
│   │   │   └── cursos.controller.js
│   │   ├── routes
│   │   │   └── cursos.routes.js
│   │   └── app.js
│   ├── .env
│   └── package.json
|
├── frontend
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
├── database
│   └── script.sql
│
└── README.md

Base de datos

Nombre de la base de datos:
universidad_xyz

Tablas utilizadas:

estudiantes
cursos

El script de creación de la base de datos se encuentra en:
database/script.sql

Instalación


Primero clonar el repositorio:
git clone URL_DEL_REPOSITORIO

Entrar al proyecto:
cd pa3-ingenieria-web

Configuración de variables de entorno

Cada microservicio debe tener su propio archivo .env.

Ejemplo para estudiantes-service:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=TU_CONTRASEÑA
DB_NAME=universidad_xyz
DB_PORT=3306

PORT=3001

Ejemplo para cursos-service:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=TU_CONTRASEÑA
DB_NAME=universidad_xyz
DB_PORT=3306

PORT=3002

Ejecutar microservicio de estudiantes

Entrar a la carpeta del microservicio:
cd estudiantes-service

Instalar dependencias:
npm install

Ejecutar el servidor:
npm run dev

Servidor:

http://localhost:3001

ndpoints disponibles:

GET     /api/estudiantes
GET     /api/estudiantes/:id
POST    /api/estudiantes
PUT     /api/estudiantes/:id
DELETE  /api/estudiantes/:id
Ejecutar microservicio de cursos

Entrar a la carpeta del microservicio:

cd cursos-service

Instalar dependencias:

npm install

Ejecutar el servidor:

npm run dev

Servidor:

http://localhost:3002

Endpoints disponibles:

GET     /api/cursos
GET     /api/cursos/:id
POST    /api/cursos
PUT     /api/cursos/:id
DELETE  /api/cursos/:id
Pruebas con curl

Listar estudiantes:

curl.exe http://localhost:3001/api/estudiantes

Listar cursos:

curl.exe http://localhost:3002/api/cursos

Registrar estudiante usando PowerShell:

$body = @{
  codigo = "E001"
  nombres = "Juan"
  apellidos = "Perez"
  correo = "juan.perez@universidad.edu"
  carrera = "Ingenieria de Sistemas"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3001/api/estudiantes" -Method POST -Body $body -ContentType "application/json"


Registrar curso usando PowerShell:

$body = @{
  codigo = "C001"
  nombre = "Ingenieria Web"
  creditos = 4
  docente = "Carlos Ramirez"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3002/api/cursos" -Method POST -Body $body -ContentType "application/json"

Descripción de los microservicios
Microservicio de Estudiantes

Permite gestionar la información de estudiantes mediante operaciones CRUD.

Campos principales:

ID
Código
Nombres
Apellidos
Correo
Carrera
Microservicio de Cursos

Permite gestionar la información de cursos mediante operaciones CRUD.

Campos principales:

ID
Código
Nombre
Créditos
Docente
Autor

Proyecto desarrollado para el Producto Académico N° 03 del curso de Ingeniería Web. rojas fuente giorgio
