import { Product } from '../models/product.model.js';

/**
 * Encapsula la persistencia de productos en MongoDB.
 */
export class ProductRepository {
  async create(payload) {
    return Product.create(payload);
  }

  async findAll({ filters, pagination, sort }) {
    const { page, limit } = pagination;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Product.find(filters).sort(sort).skip(skip).limit(limit),
      Product.countDocuments(filters)
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1
    };
  }

  async findById(id) {
    return Product.findById(id);
  }

  async findByIdAndReplace(id, payload) {
    return Product.findOneAndReplace({ _id: id }, payload, {
      new: true,
      runValidators: true
    });
  }

  async findByIdAndUpdate(id, payload) {
    return Product.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    });
  }

  async findByIdAndDelete(id) {
    return Product.findByIdAndDelete(id);
  }
}
