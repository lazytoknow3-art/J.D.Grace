import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useProductStore } from '@/store';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
  Image as ImageIcon,
  Box,
} from 'lucide-react';
import { cn } from '@/utils';

const PRICE_UNITS = [
  { value: 'per piece', label: 'Per Piece' },
  { value: 'per metre', label: 'Per Metre' },
  { value: 'per bundle', label: 'Per Bundle' },
  { value: 'per kg', label: 'Per Kg' },
];

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.coerce.number().positive('Price must be greater than 0'),
  priceUnit: z.string().min(1, 'Price unit is required'),
  description: z.string().optional(),
  usageInfo: z.string().optional(),
  specs: z.string().optional(),
  stockStatus: z.enum(['in_stock', 'out_of_stock']),
  quantity: z.coerce.number().int().min(0).optional(),
  colors: z
    .array(
      z.object({
        name: z.string().min(1, 'Color name required'),
        hex: z.string().min(1, 'Pick a color'),
      })
    )
    .optional(),
});

export default function ProductForm({ product, onCancel, onSuccess }) {
  const { categories, fetchCategories, createProduct, updateProduct } = useProductStore();
  const isEdit = Boolean(product);

  const [imageFiles, setImageFiles] = useState([]);
  const [existingImages, setExistingImages] = useState(product?.images || []);
  const [modelFile, setModelFile] = useState(null);
  const [existingModel, setExistingModel] = useState(product?.model3d || null);
  const [submitting, setSubmitting] = useState(false);
  const [imageError, setImageError] = useState('');

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name || '',
      category: product?.category || '',
      price: product?.price || '',
      priceUnit: product?.priceUnit || 'per piece',
      description: product?.description || '',
      usageInfo: product?.usageInfo || '',
      specs: product?.specs || '',
      stockStatus: product?.stockStatus || 'in_stock',
      quantity: product?.quantity ?? 0,
      colors: product?.colors?.length ? product.colors : [],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'colors' });

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Image dropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
    maxFiles: 8,
    onDrop: (accepted) => {
      const total = imageFiles.length + existingImages.length + accepted.length;
      if (total > 8) {
        toast.error('Maximum 8 images allowed');
        return;
      }
      setImageFiles((prev) => [...prev, ...accepted]);
      setImageError('');
    },
    onDropRejected: () => {
      toast.error('Only JPEG, PNG, and WebP images are accepted');
    },
  });

  const removeNewImage = (index) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const stockStatus = watch('stockStatus');

  const onSubmit = async (values) => {
    // Validate at least one image for new products
    if (!isEdit && imageFiles.length === 0) {
      setImageError('At least one image is required');
      return;
    }
    if (isEdit && imageFiles.length === 0 && existingImages.length === 0) {
      setImageError('At least one image is required');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();

      // Text fields
      formData.append('name', values.name);
      formData.append('category', values.category);
      formData.append('price', String(values.price));
      formData.append('priceUnit', values.priceUnit);
      formData.append('description', values.description || '');
      formData.append('usageInfo', values.usageInfo || '');
      formData.append('specs', values.specs || '');
      formData.append('stockStatus', values.stockStatus);
      formData.append('quantity', String(values.quantity || 0));

      // Colors as JSON
      if (values.colors && values.colors.length > 0) {
        formData.append('colors', JSON.stringify(values.colors));
      }

      // Images
      imageFiles.forEach((file) => {
        formData.append('images', file);
      });

      // Existing images (URLs to keep)
      if (isEdit && existingImages.length > 0) {
        formData.append('existingImages', JSON.stringify(existingImages));
      }

      // 3D model
      if (modelFile) {
        formData.append('model3d', modelFile);
      } else if (isEdit && existingModel) {
        formData.append('existingModel', existingModel);
      }

      if (isEdit) {
        await updateProduct(product._id, formData);
        toast.success('Product updated successfully');
      } else {
        await createProduct(formData);
        toast.success('Product created successfully');
      }

      onSuccess();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save product';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onCancel}
          className="p-2 rounded-lg hover:bg-steel-100 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-navy-500" />
        </button>
        <h2 className="font-heading text-xl font-bold text-navy-500">
          {isEdit ? 'Edit Product' : 'Add New Product'}
        </h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Info Card */}
        <div className="bg-white rounded-xl border border-steel-100 p-6">
          <h3 className="font-heading font-semibold text-navy-500 mb-4">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div className="md:col-span-2">
              <label htmlFor="name" className="label-field">
                Product Name *
              </label>
              <input
                id="name"
                type="text"
                placeholder="e.g. CPVC Elbow 25mm"
                className={cn('input-field', errors.name && 'border-red-400')}
                {...register('name')}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="label-field">
                Category *
              </label>
              <select
                id="category"
                className={cn('input-field', errors.category && 'border-red-400')}
                {...register('category')}
              >
                <option value="">Select category</option>
                {categories.map((c) => {
                  const catName = typeof c === 'string' ? c : c.name;
                  return (
                    <option key={catName} value={catName}>
                      {catName}
                    </option>
                  );
                })}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-red-500">{errors.category.message}</p>
              )}
            </div>

            {/* Price */}
            <div>
              <label htmlFor="price" className="label-field">
                Price (₹) *
              </label>
              <input
                id="price"
                type="number"
                step="0.01"
                placeholder="0.00"
                className={cn('input-field', errors.price && 'border-red-400')}
                {...register('price')}
              />
              {errors.price && (
                <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>
              )}
            </div>

            {/* Price Unit */}
            <div>
              <label htmlFor="priceUnit" className="label-field">
                Price Unit
              </label>
              <select id="priceUnit" className="input-field" {...register('priceUnit')}>
                {PRICE_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Stock Status */}
            <div>
              <label className="label-field">Stock Status</label>
              <button
                type="button"
                onClick={() =>
                  setValue(
                    'stockStatus',
                    stockStatus === 'in_stock' ? 'out_of_stock' : 'in_stock'
                  )
                }
                className={cn(
                  'w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-body font-medium text-sm transition-colors min-h-[44px] border',
                  stockStatus === 'in_stock'
                    ? 'bg-green-50 border-green-300 text-green-700'
                    : 'bg-red-50 border-red-300 text-red-700'
                )}
              >
                {stockStatus === 'in_stock' ? '✓ In Stock' : '✕ Sold Out'}
              </button>
            </div>

            {/* Quantity */}
            <div>
              <label htmlFor="quantity" className="label-field">
                Quantity
              </label>
              <input
                id="quantity"
                type="number"
                min="0"
                placeholder="0"
                className="input-field"
                {...register('quantity')}
              />
            </div>
          </div>
        </div>

        {/* Description Card */}
        <div className="bg-white rounded-xl border border-steel-100 p-6">
          <h3 className="font-heading font-semibold text-navy-500 mb-4">Details</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="description" className="label-field">
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                placeholder="Describe the product features, material, sizes…"
                className="input-field resize-y"
                {...register('description')}
              />
            </div>
            <div>
              <label htmlFor="usageInfo" className="label-field">
                Usage Information
              </label>
              <textarea
                id="usageInfo"
                rows={3}
                placeholder="Where and how this product is used…"
                className="input-field resize-y"
                {...register('usageInfo')}
              />
            </div>
            <div>
              <label htmlFor="specs" className="label-field">
                Specifications
              </label>
              <input
                id="specs"
                type="text"
                placeholder="e.g. Size: 25mm, Material: CPVC, Pressure: 10kg/cm²"
                className="input-field"
                {...register('specs')}
              />
            </div>
          </div>
        </div>

        {/* Colors Card */}
        <div className="bg-white rounded-xl border border-steel-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-navy-500">Colors</h3>
            <button
              type="button"
              onClick={() => append({ name: '', hex: '#13A8E0' })}
              className="btn-ghost text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Color
            </button>
          </div>

          {fields.length === 0 && (
            <p className="text-sm text-steel-400 text-center py-4">
              No colors added. Click "Add Color" to start.
            </p>
          )}

          <div className="space-y-3">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-3">
                <input
                  type="color"
                  className="w-10 h-10 rounded-lg border border-steel-200 cursor-pointer p-0.5"
                  {...register(`colors.${index}.hex`)}
                />
                <input
                  type="text"
                  placeholder="Color name"
                  className={cn(
                    'input-field flex-1',
                    errors.colors?.[index]?.name && 'border-red-400'
                  )}
                  {...register(`colors.${index}.name`)}
                />
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          {errors.colors && typeof errors.colors.message === 'string' && (
            <p className="mt-2 text-xs text-red-500">{errors.colors.message}</p>
          )}
        </div>

        {/* Images Card */}
        <div className="bg-white rounded-xl border border-steel-100 p-6">
          <h3 className="font-heading font-semibold text-navy-500 mb-4">
            Product Images {!isEdit && '*'}
          </h3>

          {/* Dropzone */}
          <div
            {...getRootProps()}
            className={cn(
              'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors',
              isDragActive
                ? 'border-aqua-400 bg-aqua-50'
                : imageError
                ? 'border-red-300 bg-red-50'
                : 'border-steel-200 hover:border-aqua-400 hover:bg-aqua-50/30'
            )}
          >
            <input {...getInputProps()} />
            <Upload className="w-8 h-8 text-steel-400 mx-auto mb-2" />
            <p className="text-sm text-steel-500 font-body">
              {isDragActive ? 'Drop images here…' : 'Drag & drop images, or click to browse'}
            </p>
            <p className="text-xs text-steel-400 mt-1">JPEG, PNG, WebP • Max 8 files</p>
          </div>
          {imageError && <p className="mt-2 text-xs text-red-500">{imageError}</p>}

          {/* Existing Image previews */}
          {existingImages.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-medium text-steel-500 mb-2">Current Images</p>
              <div className="flex flex-wrap gap-3">
                {existingImages.map((url, i) => (
                  <div key={`existing-${i}`} className="relative group">
                    <img
                      src={url}
                      alt={`Product ${i + 1}`}
                      className="w-20 h-20 rounded-lg object-cover border border-steel-100"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(i)}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New Image previews */}
          {imageFiles.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-medium text-steel-500 mb-2">New Images</p>
              <div className="flex flex-wrap gap-3">
                {imageFiles.map((file, i) => (
                  <div key={`new-${i}`} className="relative group">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="w-20 h-20 rounded-lg object-cover border border-steel-100"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(i)}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <p className="text-[10px] text-steel-400 mt-1 truncate max-w-[80px]">
                      {file.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 3D Model Card */}
        <div className="bg-white rounded-xl border border-steel-100 p-6">
          <h3 className="font-heading font-semibold text-navy-500 mb-4">3D Model</h3>
          <div className="flex items-center gap-4">
            <label className="flex-1">
              <div className="flex items-center gap-3 px-4 py-3 border border-steel-200 rounded-lg cursor-pointer hover:border-aqua-400 transition-colors min-h-[44px]">
                <Box className="w-5 h-5 text-steel-400" />
                <span className="text-sm text-steel-500 font-body truncate">
                  {modelFile
                    ? modelFile.name
                    : existingModel
                    ? 'Current model: ' + existingModel.split('/').pop()
                    : 'Upload .glb file'}
                </span>
              </div>
              <input
                type="file"
                accept=".glb"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setModelFile(file);
                    setExistingModel(null);
                  }
                }}
              />
            </label>
            {(modelFile || existingModel) && (
              <button
                type="button"
                onClick={() => {
                  setModelFile(null);
                  setExistingModel(null);
                }}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pb-6">
          <button type="button" onClick={onCancel} className="btn-ghost">
            Cancel
          </button>
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {isEdit ? 'Updating…' : 'Creating…'}
              </>
            ) : isEdit ? (
              'Update Product'
            ) : (
              'Create Product'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
