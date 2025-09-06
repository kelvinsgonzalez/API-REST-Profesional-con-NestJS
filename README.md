# Productos API — Backend Robusto con NestJS
API de productos con NestJS + TypeORM + PostgreSQL. Incluye validaciones, reglas de negocio (SKU único, stock no negativo, no eliminar con stock > 0), endpoint de búsqueda avanzada con paginación/orden y Swagger.

## Ejecutar
1. Tener Docker Desktop y Node.js 20.x.
2. `docker compose up -d`
3. `npm install`
4. (Opcional) `npm run seed`
5. `npm run start:dev`
- Swagger: http://localhost:3000/docs

## Endpoints
- `POST /productos` crear
- `GET /productos` listar
- `GET /productos/:id` detalle
- `PATCH /productos/:id` actualizar
- `DELETE /productos/:id` eliminar (solo si stock = 0)
- `POST /productos/search` búsqueda avanzada

## Búsqueda avanzada — body ejemplo
```json
{
  "page": 1,
  "limit": 10,
  "sortBy": "precio",
  "order": "DESC",
  "filters": {
    "nombre": "guitarra"
  }
}
```
