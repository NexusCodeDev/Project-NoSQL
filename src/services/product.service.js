import mongoose from 'mongoose';

import { ProductRepository } from '../repositories/product.repository.js';
import { ApiError } from '../utils/ApiError.js';

const productRepository = new ProductRepository();

const normalizeNumber = (value, defaultValue) => {
  const parsedValue = Number(value);

  return Number.isNaN(parsedValue) ? defaultValue : parsedValue;
};

const buildFilters = ({ productType, search, minPrice, maxPrice, isActive }) => {
  const filters = {};

  if (productType) {
    filters.productType = String(productType).toLowerCase();
  }

  if (search) {
    filters.$text = {
      $search: search
    };
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filters.price = {};

    if (minPrice !== undefined) {
      filters.price.$gte = normalizeNumber(minPrice, 0);
    }

    if (maxPrice !== undefined) {
      filters.price.$lte = normalizeNumber(maxPrice, Number.MAX_SAFE_INTEGER);
    }
  }

  if (isActive !== undefined) {
    filters.isActive = String(isActive).toLowerCase() === 'true';
  }

  return filters;
};

const getPagination = ({ page, limit }) => {
  return {
    page: Math.max(1, normalizeNumber(page, 1)),
    limit: Math.min(100, Math.max(1, normalizeNumber(limit, 10)))
  };
};

const getSort = ({ sortBy = 'createdAt', sortOrder = 'desc' }) => {
  return {
    [sortBy]: sortOrder === 'asc' ? 1 : -1
  };
};

const assertValidObjectId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError('El id del producto no es válido.', 400);
  }
};

const assertProductExists = (product) => {
  if (!product) {
    throw new ApiError('Producto no encontrado.', 404);
  }
};

/**
 * Orquesta el alta de un producto.
 */
export const createProduct = async (payload) => {
  try {
    return await productRepository.create(payload);
  } catch (error) {
    if (error.code === 11000) {
      throw new ApiError('Ya existe un producto con ese SKU.', 409);
    }

    throw error;
  }
};

/**
 * Lista productos usando filtros compatibles con un catálogo NoSQL.
 */
export const getProducts = async (query) => {
  const filters = buildFilters(query);
  const pagination = getPagination(query);
  const sort = getSort(query);

  const result = await productRepository.findAll({ filters, pagination, sort });

  return {
    data: result.items,
    meta: {
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
      filters
    }
  };
};

/**
 * Busca un producto por id y falla con 404 si no existe.
 */
export const getProductById = async (id) => {
  assertValidObjectId(id);

  const product = await productRepository.findById(id);

  assertProductExists(product);

  return product;
};

/**
 * Reemplaza por completo un documento de producto.
 */
export const replaceProduct = async (id, payload) => {
  assertValidObjectId(id);

  try {
    const product = await productRepository.findByIdAndReplace(id, payload);

    assertProductExists(product);

    return product;
  } catch (error) {
    if (error.code === 11000) {
      throw new ApiError('Ya existe un producto con ese SKU.', 409);
    }

    throw error;
  }
};

/**
 * Aplica cambios parciales sobre un producto.
 */
export const updateProduct = async (id, payload) => {
  assertValidObjectId(id);

  try {
    const product = await productRepository.findByIdAndUpdate(id, payload);

    assertProductExists(product);

    return product;
  } catch (error) {
    if (error.code === 11000) {
      throw new ApiError('Ya existe un producto con ese SKU.', 409);
    }

    throw error;
  }
};

/**
 * Elimina un producto del catálogo.
 */
export const deleteProduct = async (id) => {
  assertValidObjectId(id);

  const product = await productRepository.findByIdAndDelete(id);

  assertProductExists(product);

  return product;
};
