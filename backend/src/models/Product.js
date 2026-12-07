import mongoose from 'mongoose';
import slugify from 'slugify';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  category: {
    type: mongoose.Schema.Types.Mixed,
    required: [true, 'Category is required'],
  },
  description: {
    type: String,
    default: '',
  },
  usageInfo: {
    type: String,
    default: '',
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  priceUnit: {
    type: String,
    default: 'per piece',
  },
  colors: [{
    name: { type: String },
    hex: { type: String },
  }],
  stockStatus: {
    type: String,
    enum: ['in_stock', 'sold_out'],
    default: 'in_stock',
  },
  quantity: {
    type: Number,
    default: 0,
    min: 0,
  },
  specs: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
  images: [{
    type: String,
  }],
  model3D: {
    glbUrl: { type: String, default: '' },
    usdzUrl: { type: String, default: '' },
    status: { type: String, default: 'unavailable' },
    posterUrl: { type: String, default: '' },
  },
  workingDemoUrl: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

// Generate slug from name before saving
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

// Index for search
productSchema.index({ name: 'text', description: 'text' });

const Product = mongoose.model('Product', productSchema);
export default Product;
