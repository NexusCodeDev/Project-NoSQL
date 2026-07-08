import { Router } from 'express';

import { productRoutes } from './product.routes.js';

export const apiRouter = Router();

apiRouter.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API operativa.'
  });
});

apiRouter.use('/products', productRoutes);
