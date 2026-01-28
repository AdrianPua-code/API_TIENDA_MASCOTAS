const rateLimit = require('express-rate-limit');

// Limitador de peticiones: máximo 5 peticiones cada 2 minutos por IP
const limiter = rateLimit({
  windowMs: 2 * 60 * 1000, // 2 minutos
  max: 5, // máximo 5 peticiones
  message: {
    success: false,
    error: 'Demasiadas peticiones desde esta IP, por favor intente nuevamente en 2 minutos'
  },
  standardHeaders: true, // Retorna info de rate limit en headers `RateLimit-*`
  legacyHeaders: false, // Desactiva headers `X-RateLimit-*`
  // Función para identificar al cliente (por IP)
  keyGenerator: (req) => {
    return req.ip || req.connection.remoteAddress;
  },
  // Handler cuando se excede el límite
  handler: (req, res) => {
    console.log(`Rate limit excedido para IP: ${req.ip}`);
    res.status(429).json({
      success: false,
      error: 'Demasiadas peticiones desde esta IP, por favor intente nuevamente en 2 minutos',
      retryAfter: '2 minutos'
    });
  },
  // Omitir rate limit para ciertas rutas (opcional)
  skip: (req) => {
    // Puedes agregar IPs de confianza aquí si lo necesitas
    return false;
  }
});

// Limitador más estricto para endpoints sensibles (crear, actualizar, eliminar)
const strictLimiter = rateLimit({
  windowMs: 2 * 60 * 1000, // 2 minutos
  max: 3, // máximo 3 peticiones
  message: {
    success: false,
    error: 'Demasiadas peticiones de escritura. Por favor intente nuevamente en 2 minutos'
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    console.log(`Rate limit ESTRICTO excedido para IP: ${req.ip}`);
    res.status(429).json({
      success: false,
      error: 'Demasiadas peticiones de escritura desde esta IP',
      retryAfter: '2 minutos'
    });
  }
});

module.exports = { limiter, strictLimiter };