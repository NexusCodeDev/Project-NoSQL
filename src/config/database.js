import mongoose from 'mongoose';

import { env } from './env.js';

mongoose.set('strictQuery', true);

/**
 * Abre la conexión principal contra MongoDB.
 * @returns {Promise<typeof mongoose>}
 */
export const connectDatabase = async () => {
  return mongoose.connect(env.mongoUri, {
    dbName: env.dbName
  });
};
