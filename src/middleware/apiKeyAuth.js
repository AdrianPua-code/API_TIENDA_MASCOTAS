require('dotenv').config();

// Middleware para validar API Key
const validateApiKey = (req, res, next) => {
  // Obtener API key del header
  const apiKey = req.headers['x-api-key'] || req.query.api_key;
  
  // Lista de API keys válidas (en producción esto vendría de una base de datos)
  const validApiKeys = process.env.API_KEYS ? process.env.API_KEYS.split(',') : [];
  
  // Si no hay API keys configuradas, denegar acceso por seguridad
  if (validApiKeys.length === 0) {
    console.error('No hay API keys configuradas en .env');
    return res.status(500).json({
      success: false,
      error: 'Servicio no configurado correctamente'
    });
  }

  // Verificar si se proporcionó una API key
  if (!apiKey) {
    return res.status(401).json({
      success: false,
      error: 'API key requerida. Incluya el header "x-api-key" en su petición'
    });
  }

  // Validar si la API key es correcta
  if (!validApiKeys.includes(apiKey)) {
    console.log(`Intento de acceso con API key inválida: ${apiKey.substring(0, 10)}...`);
    return res.status(403).json({
      success: false,
      error: 'API key inválida'
    });
  }

  // API key válida, continuar
  console.log(`Acceso autorizado con API key válida`);
  next();
};

// Middleware opcional: solo loggear pero no bloquear (útil para desarrollo)
const logApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'] || req.query.api_key;
  
  if (apiKey) {
    console.log(`Petición con API key: ${apiKey.substring(0, 10)}...`);
  } else {
    console.log(`Petición sin API key desde IP: ${req.ip}`);
  }
  
  next();
};

module.exports = { validateApiKey, logApiKey };