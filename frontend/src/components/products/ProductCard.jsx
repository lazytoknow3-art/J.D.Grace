import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box, Eye } from 'lucide-react';
import { formatPrice, cn } from '@/utils';

export default function ProductCard({ product, index = 0 }) {
  const hasModel = product.model3D?.glbUrl || product.model3D?.status === 'ready';
  const isInStock = product.stockStatus === 'in_stock';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="card overflow-hidden group"
    >
      <Link
        to={`/products/${product._id}`}
        className="block focus:outline-none focus:ring-2 focus:ring-aqua-400 focus:ring-offset-2 rounded-xl"
        aria-label={`View details for ${product.name}`}
      >
        {/* Image */}
        <div className="relative overflow-hidden h-56 bg-steel-50">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-navy-500 via-aqua-600 to-aqua-400 flex items-center justify-center">
              <span className="text-white/60 text-5xl font-heading font-bold">
                {product.name?.charAt(0) || 'P'}
              </span>
            </div>
          )}

          {/* 3D/AR badge */}
          {hasModel && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 bg-navy-500/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
              <Box size={12} />
              <span>3D / AR</span>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-navy-500/0 group-hover:bg-navy-500/10 transition-colors duration-300 flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 bg-white/90 text-navy-500 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              <Eye size={16} />
              View Details
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-2.5">
          {/* Category tag */}
          <span className="inline-block px-2.5 py-0.5 bg-aqua-50 text-aqua-700 text-xs font-semibold rounded-full">
            {product.category}
          </span>

          {/* Name */}
          <h3 className="font-heading font-semibold text-navy-500 text-sm leading-snug line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-heading font-bold text-navy-500">
              {formatPrice(product.price)}
            </span>
            {product.priceUnit && (
              <span className="text-xs text-steel-400 font-medium">
                {product.priceUnit}
              </span>
            )}
          </div>

          {/* Color swatches */}
          {product.colors?.length > 0 && (
            <div className="flex items-center gap-1.5">
              {product.colors.map((color) => (
                <span
                  key={color.hex}
                  title={color.name}
                  className="w-5 h-5 rounded-full border-2 border-white shadow-sm ring-1 ring-steel-200"
                  style={{ backgroundColor: color.hex }}
                  aria-label={`Color: ${color.name}`}
                />
              ))}
            </div>
          )}

          {/* Stock badge */}
          <div>
            <span
              className={cn(
                isInStock ? 'badge-in-stock' : 'badge-sold-out'
              )}
            >
              <span
                className={cn(
                  'w-1.5 h-1.5 rounded-full',
                  isInStock ? 'bg-green-500' : 'bg-red-500'
                )}
              />
              {isInStock ? 'In Stock' : 'Sold Out'}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
