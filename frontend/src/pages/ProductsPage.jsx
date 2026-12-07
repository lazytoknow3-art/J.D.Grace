import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';
import { useProductStore } from '@/store';
import { sampleProducts } from '@/data/seedData';
import ProductFilters from '@/components/products/ProductFilters';
import ProductGrid from '@/components/products/ProductGrid';
import ProductSkeleton from '@/components/products/ProductSkeleton';

export default function ProductsPage() {
  const products = useProductStore((s) => s.products);
  const loading = useProductStore((s) => s.loading);
  const fetchProducts = useProductStore((s) => s.fetchProducts);
  const fetchCategories = useProductStore((s) => s.fetchCategories);
  const setFilters = useProductStore((s) => s.setFilters);
  const filteredProducts = useProductStore((s) => s.filteredProducts());
  const [searchParams] = useSearchParams();

  // Fetch products on mount, fallback to seed data
  useEffect(() => {
    const load = async () => {
      try {
        await fetchProducts();
      } catch {
        // API failed, load seed data as fallback
        useProductStore.setState({ products: sampleProducts });
      }
      try {
        await fetchCategories();
      } catch {
        // Categories will fallback inside ProductFilters
      }
    };

    if (products.length === 0) {
      load();
    }
  }, [fetchProducts, fetchCategories, products.length]);

  // Read ?category from URL and apply as initial filter
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setFilters({ category: categoryParam });
    }
  }, [searchParams, setFilters]);

  return (
    <>
      <Helmet>
        <title>Products — J.D.Grace Agency</title>
        <meta
          name="description"
          content="Browse our comprehensive catalog of PVC, CPVC, HDPE, and GI pipes, fittings, and valves. Quality products for water supply, plumbing, and industrial applications."
        />
        <meta property="og:title" content="Products — J.D.Grace Agency" />
        <meta
          property="og:description"
          content="Browse our comprehensive catalog of PVC, CPVC, HDPE, and GI pipes, fittings, and valves."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/products" />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen"
      >
        {/* Page header */}
        <section className="bg-gradient-navy text-white pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center max-w-2xl mx-auto"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight leading-tight mb-4 sm:mb-5">
                Our Products
              </h1>
              <p className="text-steel-200 text-base sm:text-lg leading-relaxed">
                Explore our complete range of pipes, fittings, and valves. Built to last,
                engineered for performance.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main content */}
        <section className="section-padding">
          <div className="container-custom">
            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ProductFilters />
            </motion.div>

            {/* Loading state */}
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            )}

            {/* Products grid */}
            {!loading && filteredProducts.length > 0 && (
              <ProductGrid products={filteredProducts} />
            )}

            {/* Empty state */}
            {!loading && filteredProducts.length === 0 && products.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-20"
              >
                <Package size={56} className="mx-auto text-steel-300 mb-4" />
                <h3 className="font-heading font-semibold text-xl text-navy-500 mb-2">
                  No products found
                </h3>
                <p className="text-steel-400 max-w-md mx-auto">
                  Try adjusting your search or filter criteria to find what you&apos;re looking for.
                </p>
                <button
                  onClick={() => setFilters({ search: '', category: '', stockStatus: '' })}
                  className="btn-outline mt-6"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </div>
        </section>
      </motion.div>
    </>
  );
}
