import Product from '../models/Product.js';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import slugify from 'slugify';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '..', '..', 'public', 'uploads', 'products');

/**
 * Process uploaded images with sharp — resize to max 1200px, convert to webp, quality 80.
 * Returns array of relative URL paths.
 */
async function processImages(files) {
  const processed = [];

  for (const file of files) {
    const outputName = `${uuidv4()}.webp`;
    const outputPath = path.join(uploadsDir, outputName);

    await sharp(file.path)
      .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outputPath);

    // Remove the original uploaded file (non-webp)
    if (file.path !== outputPath) {
      fs.unlink(file.path, () => {});
    }

    processed.push(`/uploads/products/${outputName}`);
  }

  return processed;
}

/**
 * Delete image files from disk.
 */
function deleteImageFiles(images) {
  for (const imgPath of images) {
    const fullPath = path.resolve(__dirname, '..', '..', 'public', imgPath);
    fs.unlink(fullPath, () => {});
  }
}

/**
 * GET /api/products
 * Fetch all products with optional search, category, and stockStatus filters.
 */
export const getProducts = async (req, res) => {
  try {
    const { search, category, stockStatus } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (stockStatus) {
      filter.stockStatus = stockStatus;
    }

    const products = await Product.find(filter)
      .populate('category', 'name slug icon')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (err) {
    console.error('getProducts error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch products',
    });
  }
};

/**
 * GET /api/products/:id
 * Fetch a single product by ID.
 */
export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name slug icon');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (err) {
    console.error('getProduct error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch product',
    });
  }
};

/**
 * POST /api/products
 * Create a new product. Expects multipart form data.
 */
export const createProduct = async (req, res) => {
  try {
    const {
      name, category, description, usageInfo, price, priceUnit,
      colors, stockStatus, quantity, specs, workingDemoUrl,
    } = req.body;

    // Process uploaded images
    let images = [];
    if (req.files && req.files.length > 0) {
      images = await processImages(req.files);
    }

    // Parse JSON fields if they come as strings
    let parsedColors = colors;
    if (typeof colors === 'string') {
      try { parsedColors = JSON.parse(colors); } catch { parsedColors = []; }
    }

    let parsedSpecs = specs;
    if (typeof specs === 'string') {
      try { parsedSpecs = JSON.parse(specs); } catch { parsedSpecs = {}; }
    }

    const product = await Product.create({
      name,
      slug: slugify(name, { lower: true, strict: true }),
      category,
      description,
      usageInfo,
      price: Number(price),
      priceUnit: priceUnit || 'per piece',
      colors: parsedColors || [],
      stockStatus: stockStatus || 'in_stock',
      quantity: Number(quantity) || 0,
      specs: parsedSpecs || {},
      images,
      workingDemoUrl: workingDemoUrl || '',
    });

    const populated = await Product.findById(product._id).populate('category', 'name slug icon');

    return res.status(201).json({
      success: true,
      product: populated,
    });
  } catch (err) {
    console.error('createProduct error:', err);
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to create product',
    });
  }
};

/**
 * PUT /api/products/:id
 * Update a product. Optionally accepts new images.
 */
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    const {
      name, category, description, usageInfo, price, priceUnit,
      colors, stockStatus, quantity, specs, workingDemoUrl, existingImages,
    } = req.body;

    // Process new uploaded images
    let newImages = [];
    if (req.files && req.files.length > 0) {
      newImages = await processImages(req.files);
    }

    // Determine which existing images to keep
    let keptImages = [];
    if (existingImages) {
      try {
        keptImages = typeof existingImages === 'string' ? JSON.parse(existingImages) : existingImages;
      } catch {
        keptImages = [];
      }
    }

    // Delete removed images from disk
    const removedImages = product.images.filter(img => !keptImages.includes(img));
    deleteImageFiles(removedImages);

    // Merge kept + new images
    const finalImages = [...keptImages, ...newImages];

    // Parse JSON fields
    let parsedColors = colors;
    if (typeof colors === 'string') {
      try { parsedColors = JSON.parse(colors); } catch { parsedColors = product.colors; }
    }

    let parsedSpecs = specs;
    if (typeof specs === 'string') {
      try { parsedSpecs = JSON.parse(specs); } catch { parsedSpecs = product.specs; }
    }

    // Update fields
    if (name !== undefined) {
      product.name = name;
      product.slug = slugify(name, { lower: true, strict: true });
    }
    if (category !== undefined) product.category = category;
    if (description !== undefined) product.description = description;
    if (usageInfo !== undefined) product.usageInfo = usageInfo;
    if (price !== undefined) product.price = Number(price);
    if (priceUnit !== undefined) product.priceUnit = priceUnit;
    if (parsedColors !== undefined) product.colors = parsedColors;
    if (stockStatus !== undefined) product.stockStatus = stockStatus;
    if (quantity !== undefined) product.quantity = Number(quantity);
    if (parsedSpecs !== undefined) product.specs = parsedSpecs;
    if (workingDemoUrl !== undefined) product.workingDemoUrl = workingDemoUrl;
    product.images = finalImages;

    await product.save();

    const populated = await Product.findById(product._id).populate('category', 'name slug icon');

    return res.status(200).json({
      success: true,
      product: populated,
    });
  } catch (err) {
    console.error('updateProduct error:', err);
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to update product',
    });
  }
};

/**
 * DELETE /api/products/:id
 * Remove a product and its image files.
 */
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Delete image files from disk
    deleteImageFiles(product.images);

    await Product.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (err) {
    console.error('deleteProduct error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete product',
    });
  }
};

/**
 * PATCH /api/products/:id/stock
 * Toggle stock status.
 */
export const toggleStock = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    product.stockStatus = product.stockStatus === 'in_stock' ? 'sold_out' : 'in_stock';
    await product.save();

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (err) {
    console.error('toggleStock error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to toggle stock status',
    });
  }
};

/**
 * PATCH /api/products/:id/price
 * Update product price.
 */
export const updatePrice = async (req, res) => {
  try {
    const { price } = req.body;

    if (price === undefined || price === null) {
      return res.status(400).json({
        success: false,
        message: 'Price is required',
      });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { price: Number(price) },
      { new: true, runValidators: true }
    ).populate('category', 'name slug icon');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (err) {
    console.error('updatePrice error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to update price',
    });
  }
};
