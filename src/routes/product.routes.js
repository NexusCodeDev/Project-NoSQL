import { Router } from 'express';

import {
  createProductController,
  deleteProductController,
  getProductByIdController,
  getProductsController,
  replaceProductController,
  updateProductController
} from '../controllers/product.controller.js';
import {
  createProductValidation,
  handleValidationResult,
  productIdValidation,
  replaceProductValidation,
  updateProductValidation
} from '../validators/product.validator.js';

export const productRoutes = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - sku
 *         - productType
 *         - price
 *         - attributes
 *       properties:
 *         _id:
 *           type: string
 *           example: 686bf39f6db0fcbce0cba111
 *         name:
 *           type: string
 *           example: Casa campestre
 *         sku:
 *           type: string
 *           example: HOME-001
 *         description:
 *           type: string
 *           example: Casa de dos pisos con patio amplio.
 *         productType:
 *           type: string
 *           example: house
 *         price:
 *           type: number
 *           example: 350000
 *         stock:
 *           type: integer
 *           example: 1
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *         images:
 *           type: array
 *           items:
 *             type: string
 *         attributes:
 *           type: object
 *           additionalProperties: true
 *           example:
 *             bedrooms: 4
 *             bathrooms: 3
 *             lotArea: 420
 *             location: Chia
 *         isActive:
 *           type: boolean
 *           example: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     ProductInput:
 *       type: object
 *       required:
 *         - name
 *         - sku
 *         - productType
 *         - price
 *         - attributes
 *       properties:
 *         name:
 *           type: string
 *         sku:
 *           type: string
 *         description:
 *           type: string
 *         productType:
 *           type: string
 *         price:
 *           type: number
 *         stock:
 *           type: integer
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *         images:
 *           type: array
 *           items:
 *             type: string
 *         attributes:
 *           type: object
 *           additionalProperties: true
 *         isActive:
 *           type: boolean
 *     ApiError:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *         errors:
 *           type: array
 *           nullable: true
 */

/**
 * @swagger
 * /api/v1/products:
 *   post:
 *     summary: Crea un producto
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Producto creado.
 *       400:
 *         description: Error de validación.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *   get:
 *     summary: Lista productos con filtros y paginación
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: productType
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Listado de productos.
 */
productRoutes
  .route('/')
  .post(createProductValidation, handleValidationResult, createProductController)
  .get(getProductsController);

/**
 * @swagger
 * /api/v1/products/{id}:
 *   get:
 *     summary: Obtiene un producto por id
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Producto encontrado.
 *       404:
 *         description: Producto no encontrado.
 *   put:
 *     summary: Reemplaza completamente un producto
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Producto reemplazado.
 *   patch:
 *     summary: Actualiza parcialmente un producto
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Producto actualizado.
 *   delete:
 *     summary: Elimina un producto
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Producto eliminado.
 */
productRoutes
  .route('/:id')
  .get(productIdValidation, handleValidationResult, getProductByIdController)
  .put(
    productIdValidation,
    replaceProductValidation,
    handleValidationResult,
    replaceProductController
  )
  .patch(
    productIdValidation,
    updateProductValidation,
    handleValidationResult,
    updateProductController
  )
  .delete(productIdValidation, handleValidationResult, deleteProductController);
