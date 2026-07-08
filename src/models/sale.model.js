import mongoose from 'mongoose';

const { Schema } = mongoose;

const saleLineSchema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unitPrice: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    _id: false
  }
);

const saleSchema = new Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },
    customerName: {
      type: String,
      required: true,
      trim: true
    },
    items: {
      type: [saleLineSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: 'La venta debe incluir al menos un producto.'
      }
    },
    total: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    timestamps: true,
    versionKey: false,
    collection: 'sales'
  }
);

/**
 * Modelo preparado para la colección de ventas.
 */
export const Sale = mongoose.model('Sale', saleSchema);
