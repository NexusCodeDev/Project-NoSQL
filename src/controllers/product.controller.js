import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  replaceProduct,
  updateProduct
} from '../services/product.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Crea un producto nuevo.
 */
export const createProductController = asyncHandler(async (req, res) => {
  const product = await createProduct(req.body);

  res.status(201).json({
    success: true,
    message: 'Producto creado correctamente.',
    data: product
  });
});

/**
 * Obtiene el listado paginado de productos.
 */
export const getProductsController = asyncHandler(async (req, res) => {
  const result = await getProducts(req.query);

  res.status(200).json({
    success: true,
    message: 'Productos obtenidos correctamente.',
    ...result
  });
});

/**
 * Obtiene el detalle de un producto por id.
 */
export const getProductByIdController = asyncHandler(async (req, res) => {
  const product = await getProductById(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Producto obtenido correctamente.',
    data: product
  });
});

/**
 * Reemplaza completamente un producto existente.
 */
export const replaceProductController = asyncHandler(async (req, res) => {
  const product = await replaceProduct(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Producto reemplazado correctamente.',
    data: product
  });
});

/**
 * Actualiza parcialmente un producto existente.
 */
export const updateProductController = asyncHandler(async (req, res) => {
  const product = await updateProduct(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Producto actualizado correctamente.',
    data: product
  });
});

/**
 * Elimina un producto por id.
 */
export const deleteProductController = asyncHandler(async (req, res) => {
  await deleteProduct(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Producto eliminado correctamente.'
  });
});
