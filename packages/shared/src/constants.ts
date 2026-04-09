// Angolan provinces
export const ANGOLAN_PROVINCES = [
  'Luanda',
  'Bengo',
  'Benguela',
  'Bié',
  'Cabinda',
  'Cuando Cubango',
  'Cuanza Norte',
  'Cuanza Sul',
  'Cunene',
  'Huambo',
  'Huíla',
  'Malanje',
  'Moxico',
  'Namibe',
  'Uíge',
  'Zaire',
] as const;

// Crop types with translations
export const CROP_TYPES = {
  CORN: {
    pt: 'Milho',
    ki: 'Makaku',
    icon: '🌽',
  },
  CASSAVA: {
    pt: 'Mandioca',
    ki: 'Maku',
    icon: '🥔',
  },
  COFFEE: {
    pt: 'Café',
    ki: 'Kafé',
    icon: '☕',
  },
} as const;

// Pest types with translations
export const PEST_TYPES = {
  CATERPILLAR: {
    pt: 'Lagarta',
    ki: 'Kinkumbu',
    description: 'Lagarta no milho - Use pesticida orgânico de neem',
  },
  FUNGI: {
    pt: 'Fungo',
    ki: 'Fungo',
    description: 'Fungo na mandioca - Remova partes afetadas e aplique fungicida natural',
  },
  DROUGHT: {
    pt: 'Seca',
    ki: 'Kukuluta',
    description: 'Estresse hídrico no café - Aumente irrigação e use mulching',
  },
  RUST: {
    pt: 'Ferrugem',
    ki: 'Ferrugem',
    description: 'Ferrugem no café - Use variedades resistentes e poda sanitária',
  },
  HEALTHY: {
    pt: 'Saudável',
    ki: 'Saudável',
    description: 'Planta saudável - Continue com práticas sustentáveis',
  },
} as const;

// Sustainability recommendations
export const SUSTAINABILITY_RECOMMENDATIONS = {
  CATERPILLAR: {
    recommendation: 'Use pesticida orgânico de neem. Evite químicos para preservar o solo.',
    waterSaved: 50,
    carbonAvoided: 2.5,
    chemicalReduction: 100,
  },
  FUNGI: {
    recommendation: 'Remova partes afetadas e aplique fungicida natural. Use rotação de culturas.',
    waterSaved: 30,
    carbonAvoided: 1.8,
    chemicalReduction: 80,
  },
  DROUGHT: {
    recommendation: 'Aumente irrigação e use mulching para reter umidade. Plante variedades resistentes.',
    waterSaved: 100,
    carbonAvoided: 3.0,
    chemicalReduction: 0,
  },
  RUST: {
    recommendation: 'Use variedades resistentes e poda sanitária. Aplique calda bordalesa orgânica.',
    waterSaved: 20,
    carbonAvoided: 1.2,
    chemicalReduction: 70,
  },
  HEALTHY: {
    recommendation: 'Continue com práticas sustentáveis. Monitore regularmente.',
    waterSaved: 0,
    carbonAvoided: 0,
    chemicalReduction: 0,
  },
} as const;

// Provincial coordinates for map
export const PROVINCE_COORDINATES: Record<string, { lat: number; lng: number }> = {
  Luanda: { lat: -8.8383, lng: 13.2344 },
  Bengo: { lat: -8.7489, lng: 13.7144 },
  Benguela: { lat: -12.5754, lng: 13.4054 },
  Bié: { lat: -12.1523, lng: 17.3127 },
  Cabinda: { lat: -5.5547, lng: 12.1892 },
  'Cuando Cubango': { lat: -16.3296, lng: 18.2881 },
  'Cuanza Norte': { lat: -9.3156, lng: 14.9046 },
  'Cuanza Sul': { lat: -10.9576, lng: 14.8222 },
  Cunene: { lat: -16.0764, lng: 15.2141 },
  Huambo: { lat: -12.7766, lng: 15.7395 },
  Huíla: { lat: -14.9194, lng: 13.5404 },
  Malanje: { lat: -9.5402, lng: 16.3417 },
  Moxico: { lat: -13.1985, lng: 19.1524 },
  Namibe: { lat: -15.1964, lng: 12.1528 },
  Uíge: { lat: -7.6177, lng: 15.0401 },
  Zaire: { lat: -6.0529, lng: 13.7417 },
};

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    REFRESH: '/api/auth/refresh',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
  },
  ANALYSIS: {
    CREATE: '/api/analysis',
    LIST: '/api/analysis',
    GET: '/api/analysis/:id',
  },
  FORUM: {
    POSTS: '/api/forum/posts',
    COMMENTS: '/api/forum/posts/:id/comments',
  },
  WEATHER: {
    CURRENT: '/api/weather/current',
    FORECAST: '/api/weather/forecast',
  },
  ALERTS: {
    LIST: '/api/alerts',
    CREATE: '/api/alerts',
  },
  MAP: {
    MARKERS: '/api/map/markers',
  },
  DASHBOARD: {
    STATS: '/api/dashboard/stats',
  },
} as const;

// JWT configuration
export const JWT_CONFIG = {
  ACCESS_TOKEN_EXPIRES_IN: '15m',
  REFRESH_TOKEN_EXPIRES_IN: '7d',
} as const;

// Rate limiting
export const RATE_LIMITS = {
  GENERAL: {
    max: 100,
    timeWindow: '15min',
  },
  AUTH: {
    max: 5,
    timeWindow: '15min',
  },
  ANALYSIS: {
    max: 20,
    timeWindow: '1hour',
  },
} as const;
