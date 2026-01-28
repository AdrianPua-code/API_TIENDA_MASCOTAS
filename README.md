# API RESTful - Tienda de Mascotas

API completa para gestionar una tienda de productos para mascotas, desarrollada con Node.js, Express y MySQL.

## Características

- CRUD completo para productos, categorías y órdenes
- **Autenticación por API Key**
- **Rate Limiting (5 peticiones/2 minutos por IP)**
- Relaciones entre tablas con claves foráneas
- Transacciones para órdenes (validación de stock)
- Manejo centralizado de errores
- Validación de datos
- Soft delete para productos
- Protección contra ataques DoS
- Documentación de endpoints

## Tecnologías

- Node.js
- Express.js
- MySQL
- mysql2 (con promesas)
- express-rate-limit (Rate limiting)
- dotenv
- cors

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/AdrianPua-code/pet-store-api.git

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de MySQL y API Keys

# Generar API Keys seguras (opcional)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Crear base de datos
mysql -u root -p < pet_store.sql

# Iniciar servidor
npm run dev
```

## Estructura de la Base de Datos

### Tablas principales:
- **categories**: Categorías de productos
- **products**: Productos de la tienda
- **customers**: Clientes registrados
- **orders**: Órdenes de compra
- **order_details**: Detalles de cada orden

## Endpoints

### IMPORTANTE: Autenticación Requerida

Todas las rutas `/api/*` requieren un header de autenticación:

```
x-api-key: tu-api-key-aqui
```

**Ejemplo con cURL:**
```bash
curl -H "x-api-key: demo-key-12345" http://localhost:3000/api/products
```

**Ejemplo con JavaScript Fetch:**
```javascript
fetch('http://localhost:3000/api/products', {
  headers: {
    'x-api-key': 'demo-key-12345'
  }
})
```

### Rate Limiting

- **Límite:** 5 peticiones cada 2 minutos por IP
- **Headers de respuesta:** `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`
- **Error 429:** Demasiadas peticiones

### Base URL: `http://localhost:3000/api`

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/products` | Listar todos los productos |
| GET | `/products/:id` | Obtener producto por ID |
| POST | `/products` | Crear nuevo producto |
| PUT | `/products/:id` | Actualizar producto |
| DELETE | `/products/:id` | Eliminar producto (soft delete) |

**Ejemplo POST /products:**
```json
{
  "name": "Alimento Premium para Perro",
  "description": "Alimento balanceado de alta calidad",
  "price": 45.99,
  "stock": 50,
  "category_id": 1,
  "image_url": "https://example.com/image.jpg"
}
```

### Categorías

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/categories` | Listar todas las categorías |
| GET | `/categories/:id` | Obtener categoría con sus productos |
| POST | `/categories` | Crear nueva categoría |
| PUT | `/categories/:id` | Actualizar categoría |
| DELETE | `/categories/:id` | Eliminar categoría |

**Ejemplo POST /categories:**
```json
{
  "name": "Alimento para Perros",
  "description": "Comida seca y húmeda para perros"
}
```

### Órdenes

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/orders` | Listar todas las órdenes |
| GET | `/orders/:id` | Obtener orden por ID con detalles |
| POST | `/orders` | Crear nueva orden |
| PATCH | `/orders/:id/status` | Actualizar estado de orden |

**Ejemplo POST /orders:**
```json
{
  "customer_id": 1,
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    },
    {
      "product_id": 3,
      "quantity": 1
    }
  ]
}
```

**Estados de orden válidos:**
- `pending`
- `processing`
- `shipped`
- `delivered`
- `cancelled`

## Respuestas de la API

### Respuesta exitosa:
```json
{
  "success": true,
  "data": { ... }
}
```

### Respuesta con error:
```json
{
  "success": false,
  "error": "Mensaje de error"
}
```

## Pruebas con cURL

```bash
# Listar productos (CON API KEY)
curl -H "x-api-key: demo-key-12345" http://localhost:3000/api/products

# Crear producto (CON API KEY)
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "x-api-key: demo-key-12345" \
  -d '{
    "name": "Juguete para gato",
    "price": 12.99,
    "stock": 30,
    "category_id": 3
  }'

# Crear orden (CON API KEY)
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "x-api-key: demo-key-12345" \
  -d '{
    "customer_id": 1,
    "items": [
      {"product_id": 1, "quantity": 2}
    ]
  }'

# Intentar sin API key (debe fallar con 401)
curl http://localhost:3000/api/products
```

**Ver guía completa de pruebas en Postman:** `POSTMAN_TESTS.md`

## Características Destacadas para Portafolio

1. **Arquitectura MVC**: Separación clara de responsabilidades
2. **Seguridad por capas**: API Key + Rate Limiting
3. **Autenticación**: Sistema de API Keys con validación en middleware
4. **Protección DoS**: Rate limiting de 5 peticiones/2 min por IP
5. **Manejo de errores**: Middleware centralizado
6. **Transacciones**: Gestión segura de órdenes con rollback
7. **Validaciones**: Control de datos de entrada
8. **Relaciones SQL**: Foreign keys y JOIN queries
9. **Pool de conexiones**: Mejor rendimiento
10. **Async/Await**: Código moderno y limpio
11. **Código documentado**: Comentarios y README completo

## Seguridad

- **Autenticación por API Key** en todos los endpoints
- **Rate Limiting** para prevenir ataques DoS
- Variables de entorno para credenciales
- Validación de entrada de datos
- Prevención de SQL injection con consultas preparadas
- CORS configurado
- Trust proxy para IPs reales detrás de proxies
- Logging de intentos de acceso no autorizados

## Mejoras Futuras

- [ ] Autenticación JWT
- [ ] Paginación de resultados
- [ ] Búsqueda y filtros avanzados
- [ ] Carga de imágenes
- [ ] Tests unitarios
- [ ] Docker containerization
- [ ] Documentación con Swagger

## Autor

Adrian_yusef_pua@hotmail.com

## Licencia

MIT
