import Category from '../models/Category.js';

/**
 * GET /api/categories
 * Fetch all categories.
 */
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (err) {
    console.error('getCategories error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch categories',
    });
  }
};

/**
 * GET /api/categories/:id
 * Fetch a single category.
 */
export const getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }
    return res.status(200).json({
      success: true,
      category,
    });
  } catch (err) {
    console.error('getCategory error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch category',
    });
  }
};

/**
 * POST /api/categories
 * Create a new category.
 */
export const createCategory = async (req, res) => {
  try {
    const { name, icon } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required',
      });
    }

    const category = await Category.create({ name, icon: icon || '' });

    return res.status(201).json({
      success: true,
      category,
    });
  } catch (err) {
    console.error('createCategory error:', err);
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Category with this name already exists',
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Failed to create category',
    });
  }
};

/**
 * PUT /api/categories/:id
 * Update a category.
 */
export const updateCategory = async (req, res) => {
  try {
    const { name, icon } = req.body;

    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    if (name !== undefined) category.name = name;
    if (icon !== undefined) category.icon = icon;

    await category.save();

    return res.status(200).json({
      success: true,
      category,
    });
  } catch (err) {
    console.error('updateCategory error:', err);
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Category with this name already exists',
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Failed to update category',
    });
  }
};

/**
 * DELETE /api/categories/:id
 * Remove a category.
 */
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (err) {
    console.error('deleteCategory error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete category',
    });
  }
};
