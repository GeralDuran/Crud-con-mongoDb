# Pizzas API

API REST para gestionar un catálogo de pizzas. Permite listar, crear, actualizar y eliminar pizzas mediante endpoints HTTP.

## Tecnologías

- Node.js
- Express
- MongoDB (con Mongoose)
- Docker (para la base de datos)
- Newman + newman-reporter-htmlextra (para pruebas automatizadas con reporte HTML)

## Requisitos previos

- Node.js instalado
- Docker instalado y corriendo
- Contenedor de MongoDB ejecutándose

## Configuración de la base de datos

Levantar el contenedor de MongoDB:

```bash
docker run -d --name mongoFes -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=12345678 mongo:latest
```

La cadena de conexión usada en el proyecto es:

```
mongodb://root:12345678@localhost:27017/crud-db?authSource=admin
```

> El parámetro `authSource=admin` es necesario porque el usuario se autentica contra la base `admin`.

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

El servidor se levanta en `http://localhost:3000`.

## Endpoints

| Método | URL                        | Descripción                   |
|--------|---------------------------|-------------------------------|
| GET    | /api/v1/pizzas             | Lista todas las pizzas        |
| GET    | /api/v1/pizzas/:id         | Obtiene una pizza por ID      |
| POST   | /api/v1/pizzas             | Crea una pizza nueva          |
| PUT    | /api/v1/pizzas/:id         | Actualiza una pizza existente |
| DELETE | /api/v1/pizzas/:id         | Elimina una pizza             |

### Ejemplo de body (POST y PUT)

```json
{
  "nombre": "Pizza Margarita",
  "descripcion": "Tomate, mozzarella y albahaca fresca"
}
```

## CRUD de tamaños, bebidas y clientes

Cada recurso tiene los mismos 5 endpoints que las pizzas (`GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id`). Devuelven 201 al crear, 404 si el id no existe o es inválido, y 400 si faltan campos obligatorios.

| Recurso  | URL base             | Campos (obligatorios salvo `email`)        |
|----------|----------------------|--------------------------------------------|
| Tamaños  | /api/v1/tamanios     | nombre, diametroCm, precio                 |
| Bebidas  | /api/v1/bebidas      | nombre, tamanioMl, precio                  |
| Clientes | /api/v1/clientes     | nombre, telefono, direccion, email (opc.)  |

Ejemplo (POST /api/v1/clientes):

```json
{ "nombre": "Ana", "telefono": "5551234567", "direccion": "Calle 1 #23", "email": "ana@correo.com" }
```
## Pruebas automatizadas con Newman + HTMLExtra

Este proyecto incluye una colección Postman (`pizzas.collection.json`) con 6 casos de prueba que cubren todo el CRUD, incluyendo un caso de error 404.

### Ejecutar las pruebas y generar el reporte HTML

> ⚠️ Asegúrate de que el servidor esté corriendo (`npm run dev`) antes de ejecutar las pruebas.

```bash
npm run test:report
```

El reporte HTML se genera en:

```
reports/reporte-pizzas.html
```

Ábrelo en cualquier navegador para ver el resultado interactivo con:
- Resumen de peticiones y tests
- Detalle por request (headers, body, respuesta)
- Tiempos de respuesta
- Tests pasados / fallidos

### Colección de pruebas (`pizzas.collection.json`)

| # | Nombre                          | Método | Endpoint                   | Tests |
|---|---------------------------------|--------|---------------------------|-------|
| 1 | Obtener todas las pizzas        | GET    | /api/v1/pizzas             | 4     |
| 2 | Crear una pizza                 | POST   | /api/v1/pizzas             | 5     |
| 3 | Obtener pizza por ID            | GET    | /api/v1/pizzas/:id         | 4     |
| 4 | Actualizar pizza por ID         | PUT    | /api/v1/pizzas/:id         | 4     |
| 5 | Eliminar pizza por ID           | DELETE | /api/v1/pizzas/:id         | 4     |
| 6 | GET pizza inexistente (404)     | GET    | /api/v1/pizzas/000...000   | 3     |

> Los tests de GET/PUT/DELETE por ID usan la variable `pizzaId` que se guarda automáticamente al crear la pizza en el paso 2.

## Pruebas de carga con K6

El script prueba los endpoints GET (listar), POST, PUT y DELETE con 10 usuarios virtuales durante 30 segundos, y genera un reporte HTML al terminar.

- Script de K6: [k6/pizzas-load-test.js](https://github.com/GeralDuran/Crud-con-mongoDb/blob/main/k6/pizzas-load-test.js)
- Reporte HTML de K6: [k6/reporte-k6-pizzas.html](https://github.com/GeralDuran/Crud-con-mongoDb/blob/main/k6/reporte-k6-pizzas.html)

Para ejecutarlo (con el servidor corriendo):

```bash
npm run test:k6
```

Resultado: 1802 checks pasados, 0 fallidos y 0 peticiones fallidas.
