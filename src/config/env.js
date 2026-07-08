import dotenv from 'dotenv';

dotenv.config();

/**
 * Centraliza la lectura de variables de entorno y aplica valores por defecto.
 */
export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  mongoUri:
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nosql_catalog',
  dbName: process.env.DB_NAME || 'nosql_catalog',
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  swaggerServerUrl:
    process.env.SWAGGER_SERVER_URL || process.env.API_BASE_URL || 'http://localhost:3000'
});
