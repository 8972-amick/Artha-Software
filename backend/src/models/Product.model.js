import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, unique: true },
    description: { type: String, default: '' },
    shortDescription: String,
    features: [String],
    price: { type: Number, required: true },
    compareAtPrice: Number,
    stripePriceId: String,
    plans: [
      {
        name: String,
        price: Number,
        stripePriceId: String,
        features: [String],
        popular: Boolean,
      },
    ],
    category: { type: String, enum: ['standard', 'pro', 'enterprise'], default: 'standard' },
    images: [String],
    downloadUrl: String,
    version: String,
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
