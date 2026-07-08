import path from 'node:path';
import { fileURLToPath } from 'node:url';

import swaggerJSDoc from 'swagger-jsdoc';

import { env } from './env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const routesGlob = path.resolve(__dirname, '../routes/*.js').replaceAll('\\', '/');

/**
 * Genera la especificación OpenAPI a partir de anotaciones JSDoc.
 */
export const swaggerSpec = swaggerJSDoc({
  failOnErrors: true,
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'NoSQL Products API',
      version: '1.0.0',
      description:
        'API REST para gestionar productos heterogéneos con MongoDB y un esquema flexible orientado a NoSQL.'
    },
    servers: [
      {
        url: env.swaggerServerUrl,
        description: 'Servidor actual'
      }
    ],
    tags: [
      {
        name: 'Products',
        description: 'Operaciones CRUD del catálogo de productos'
      }
    ]
  },
  apis: [routesGlob]
});
