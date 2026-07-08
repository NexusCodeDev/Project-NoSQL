import { body, param, validationResult } from 'express-validator';

import { ApiError } from '../utils/ApiError.js';

const baseProductRules = ({ partial = false } = {}) => {
  const requiredMode = partial ? 'optional' : 'exists';

  return [
    body('name')[requiredMode]({ values: 'falsy' })
      .isString()
      .withMessage('El nombre es obligatorio.')
      .trim()
      .isLength({ min: 3, max: 120 })
      .withMessage('El nombre debe tener entre 3 y 120 caracteres.'),
    body('sku')[requiredMode]({ values: 'falsy' })
      .isString()
      .withMessage('El SKU es obligatorio.')
      .trim()
      .isLength({ min: 3, max: 60 })
      .withMessage('El SKU debe tener entre 3 y 60 caracteres.'),
    body('description')
      .optional()
      .isString()
      .withMessage('La descripción debe ser texto.')
      .trim()
      .isLength({ max: 1000 })
      .withMessage('La descripción no puede superar 1000 caracteres.'),
    body('productType')[requiredMode]({ values: 'falsy' })
      .isString()
      .withMessage('El tipo de producto es obligatorio.')
      .trim()
      .isLength({ min: 2, max: 60 })
      .withMessage('El tipo de producto debe tener entre 2 y 60 caracteres.'),
    body('price')[requiredMode]({ values: 'falsy' })
      .isFloat({ min: 0 })
      .withMessage('El precio debe ser un número mayor o igual a cero.'),
    body('stock')
      .optional()
      .isInt({ min: 0 })
      .withMessage('El stock debe ser un entero mayor o igual a cero.'),
    body('tags')
      .optional()
      .isArray()
      .withMessage('Las etiquetas deben enviarse como arreglo.'),
    body('tags.*')
      .optional()
      .isString()
      .withMessage('Cada etiqueta debe ser texto.'),
    body('images')
      .optional()
      .isArray()
      .withMessage('Las imágenes deben enviarse como arreglo.'),
    body('images.*')
      .optional()
      .isURL()
      .withMessage('Cada imagen debe ser una URL válida.'),
    body('attributes')[requiredMode]({ values: 'falsy' })
      .isObject()
      .withMessage('Los atributos deben enviarse como objeto JSON.'),
    body('isActive')
      .optional()
      .isBoolean()
      .withMessage('isActive debe ser booleano.')
  ];
};

export const productIdValidation = [
  param('id').isMongoId().withMessage('El id debe ser un ObjectId válido.')
];

export const createProductValidation = baseProductRules();

export const replaceProductValidation = baseProductRules();

export const updateProductValidation = baseProductRules({ partial: true });

/**
 * Convierte errores de validación en una respuesta uniforme.
 */
export const handleValidationResult = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  }

  return next(new ApiError('Error de validación.', 400, errors.array()));
};
