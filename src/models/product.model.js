import mongoose from 'mongoose';

const { Schema } = mongoose;

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 120
    },
    sku: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      maxlength: 60
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000
    },
    productType: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 60,
      index: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    stock: {
      type: Number,
      default: 0,
      min: 0
    },
    tags: {
      type: [String],
      default: []
    },
    images: {
      type: [String],
      default: []
    },
    attributes: {
      type: Schema.Types.Mixed,
      required: true,
      default: {}
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true,
    versionKey: false,
    collection: 'products'
  }
);

productSchema.index({ name: 'text', description: 'text', sku: 'text', productType: 'text' });

/**
 * Modelo de productos con esquema flexible para catálogos heterogéneos.
 */
export const Product = mongoose.model('Product', productSchema);
