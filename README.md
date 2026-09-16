# Pizzas API

API REST para gestionar un catálogo de pizzas. Permite listar, crear, actualizar y eliminar pizzas mediante endpoints HTTP.

## Tecnologías

- Node.js
- Express
- MongoDB (con Mongoose)
- Docker (para la base de datos)

## Requisitos previos

- Node.js instalado
- Docker instalado y corriendo
- Contenedor de MongoDB ejecutándose

## Configuración de la base de datos

Levantar el contenedor de MongoDB:

```bash
docker run -d --name mongoFes -p 27017:27017 mongo:latest

La cadena de conexión usada en el proyecto es: mongodb://root:12345678@localhost:27017/crud-db?authSource=admin

Nota: el parámetro authSource=admin es necesario porque el usuario se autentica contra la base admin.

Instalación
npm install

Ejecución
npm run dev

El servidor se levanta en http://localhost:3000.

Endpoints
Método	URL	Descripción
GET	URL/api/v1/pizzas	Lista todas las pizzas
GET	URL/api/v1/pizzas/:id	Obtiene una pizza por id
POST	URL/api/v1/pizzas	Crea una pizza nueva
PUT	URL/api/v1/pizzas/:id	Actualiza una pizza existente
DELETE	URL/api/v1/pizzas/:id	Elimina una pizza
Ejemplo de body (POST y PUT)
{
  "nombre": "Pizza Margarita",
  "descripcion": "Tomate, mozzarella y albahaca fresca"
}

Pruebas con Postman
Abre Postman.
Crea una colección llamada Pizzas.
Configura los endpoints según la tabla de arriba.
Para POST y PUT, en la pestaña Body selecciona raw y JSON, y pega el ejemplo de body.
Ejecuta las peticiones en este orden: POST → GET → PUT → DELETE o ejecutalas todas en un run 