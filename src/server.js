const express = require('express');
const cors = require('cors');
require('dotenv').config();

const routes = require('./routes');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { limiter } = require('./middleware/rateLimiter');
const { validateApiKey } = require('./middleware/apiKeyAuth');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar trust proxy para obtener IP real detrás de proxies
app.set('trust proxy', 1);

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger de peticiones
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

// Ruta raíz (pública, sin seguridad)
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API de Tienda de Mascotas',
    version: '1.0.0',
    security: {
      apiKey: 'Requerida en header "x-api-key"',
      rateLimit: '5 peticiones por 2 minutos'
    },
    endpoints: {
      products: '/api/products',
      categories: '/api/categories',
      orders: '/api/orders'
    }
  });
});

// Aplicar seguridad a todas las rutas de la API
app.use('/api', limiter);           // Rate limiting
app.use('/api', validateApiKey);    // Validación de API key

// Rutas de la API
app.use('/api', routes);

// Manejo de errores
app.use(notFound);
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}  || http://localhost:${PORT}`);
});

module.exports = app;