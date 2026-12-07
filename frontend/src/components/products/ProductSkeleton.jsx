import { motion } from 'framer-motion';

export default function ProductSkeleton() {
  return (
    <motion.div
      className="card overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image skeleton */}
      <div className="skeleton w-full h-56" />

      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Category badge */}
        <div className="skeleton h-5 w-20 rounded-full" />

        {/* Title */}
        <div className="skeleton h-5 w-full" />
        <div className="skeleton h-5 w-3/4" />

        {/* Price */}
        <div className="skeleton h-6 w-28" />

        {/* Color swatches */}
        <div className="flex gap-2">
          <div className="skeleton h-5 w-5 rounded-full" />
          <div className="skeleton h-5 w-5 rounded-full" />
          <div className="skeleton h-5 w-5 rounded-full" />
        </div>

        {/* Stock badge */}
        <div className="skeleton h-6 w-24 rounded-full" />
      </div>
    </motion.div>
  );
}
