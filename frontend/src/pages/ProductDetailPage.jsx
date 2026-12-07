import { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronRight,
  Home,
  MessageCircle,
  Phone,
  Box,
  Info,
  Wrench,
  Layers,
} from 'lucide-react';
import { useProductStore, useSettingsStore } from '@/store';
import { sampleProducts } from '@/data/seedData';
import { formatPrice, getProductJsonLd, cn } from '@/utils';
import { useIsMobile } from '@/hooks';
import ModelViewer from '@/components/products/ModelViewer';
import WhatsAppEnquiryModal from '@/components/products/WhatsAppEnquiryModal';

export default function ProductDetailPage() {
  const { id } = useParams();
  const isMobile = useIsMobile();
  const selectedProduct = useProductStore((s) => s.selectedProduct);
  const fetchProduct = useProductStore((s) => s.fetchProduct);
  const loading = useProductStore((s) => s.loading);
  const settings = useSettingsStore((s) => s.settings);

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState('');

  // Fetch product by id, fallback to seed data
  useEffect(() => {
    const load = async () => {
      try {
        const fetched = await fetchProduct(id);
        if (fetched) {
          setProduct(fetched);
          return;
        }
      } catch {
        // API failed
      }
      // Fallback to seed
      const fallback = sampleProducts.find((p) => p._id === id);
      if (fallback) {
        setProduct(fallback);
        useProductStore.setState({ selectedProduct: fallback, loading: false });
      }
    };
    load();
    // Reset image selection & enquiry state
    setActiveImage(0);
    setSelectedColor('');
    setEnquiryModalOpen(false);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, fetchProduct]);

  // Sync when selectedProduct updates from store
  useEffect(() => {
    if (selectedProduct && selectedProduct._id === id) {
      setProduct(selectedProduct);
    }
  }, [selectedProduct, id]);

  // JSON-LD
  const jsonLd = useMemo(() => {
    if (!product) return null;
    return getProductJsonLd(product);
  }, [product]);

  const isInStock = product?.stockStatus === 'in_stock';
  const hasModel = product?.model3D?.glbUrl;
  const images = product?.images?.length ? product.images : [];

  // Loading state
  if (loading && !product) {
    return (
      <div className="min-h-screen pt-16 lg:pt-20">
        <div className="container-custom section-padding">
          <div className="animate-pulse space-y-8">
            <div className="skeleton h-6 w-64" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="skeleton h-96 rounded-xl" />
              <div className="space-y-4">
                <div className="skeleton h-8 w-48" />
                <div className="skeleton h-10 w-full" />
                <div className="skeleton h-6 w-32" />
                <div className="skeleton h-24 w-full" />
                <div className="skeleton h-12 w-40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Not found
  if (!loading && !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Box size={64} className="mx-auto text-steel-300" />
          <h2 className="font-heading font-bold text-2xl text-navy-500">
            Product not found
          </h2>
          <p className="text-steel-400">
            The product you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link to="/products" className="btn-primary inline-flex">
            <ArrowLeft size={18} />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <>
      <Helmet>
        <title>{product.name} — J.D.Grace Agency</title>
        <meta
          name="description"
          content={product.description?.slice(0, 160) || `${product.name} - Quality pipe & fitting product from J.D.Grace Agency`}
        />
        <meta property="og:title" content={`${product.name} — J.D.Grace Agency`} />
        <meta
          property="og:description"
          content={product.description?.slice(0, 160)}
        />
        <meta property="og:image" content={product.images?.[0] || ''} />
        <meta property="og:type" content="product" />
        {jsonLd && (
          <script type="application/ld+json">
            {JSON.stringify(jsonLd)}
          </script>
        )}
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-white pt-16 lg:pt-20"
      >
        {/* Breadcrumb */}
        <div className="bg-steel-50 border-b border-steel-100">
          <div className="container-custom py-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
              <Link
                to="/"
                className="flex items-center gap-1 text-steel-500 hover:text-aqua-500 transition-colors min-h-[44px] px-1"
                aria-label="Home"
              >
                <Home size={14} />
                <span>Home</span>
              </Link>
              <ChevronRight size={14} className="text-steel-300" />
              <Link
                to="/products"
                className="text-steel-500 hover:text-aqua-500 transition-colors min-h-[44px] flex items-center px-1"
              >
                Products
              </Link>
              <ChevronRight size={14} className="text-steel-300" />
              <span className="text-navy-500 font-medium truncate max-w-[200px] sm:max-w-none">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Main content */}
        <section className="section-padding">
          <div className="container-custom">
            {/* Back link */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-steel-500 hover:text-aqua-500 transition-colors mb-8 font-medium text-sm min-h-[44px]"
              >
                <ArrowLeft size={18} />
                Back to Products
              </Link>
            </motion.div>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* LEFT — Image gallery */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-4"
              >
                {/* Main image */}
                <div className="relative overflow-hidden rounded-xl bg-steel-50 border border-steel-100">
                  {images.length > 0 ? (
                    <img
                      src={images[activeImage] || images[0]}
                      alt={`${product.name} — image ${activeImage + 1}`}
                      className="w-full h-72 sm:h-96 lg:h-[28rem] object-cover"
                    />
                  ) : (
                    <div className="w-full h-72 sm:h-96 lg:h-[28rem] bg-gradient-to-br from-navy-500 via-aqua-600 to-aqua-400 flex items-center justify-center">
                      <span className="text-white/40 text-7xl font-heading font-bold">
                        {product.name?.charAt(0) || 'P'}
                      </span>
                    </div>
                  )}

                  {/* Stock overlay */}
                  {!isInStock && (
                    <div className="absolute top-4 left-4">
                      <span className="badge-sold-out text-sm px-3 py-1.5">
                        Sold Out
                      </span>
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImage(idx)}
                        className={cn(
                          'shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 min-w-[44px] min-h-[44px]',
                          activeImage === idx
                            ? 'border-aqua-500 ring-2 ring-aqua-200'
                            : 'border-steel-200 hover:border-steel-300'
                        )}
                        aria-label={`View image ${idx + 1}`}
                        aria-pressed={activeImage === idx}
                      >
                        <img
                          src={img}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* RIGHT — Product details */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                {/* Category badge */}
                <span className="inline-block px-3 py-1 bg-aqua-50 text-aqua-700 text-sm font-semibold rounded-full">
                  {product.category}
                </span>

                {/* Name */}
                <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-navy-500 leading-tight">
                  {product.name}
                </h1>

                {/* Price + unit */}
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-heading font-bold text-navy-500">
                    {formatPrice(product.price)}
                  </span>
                  {product.priceUnit && (
                    <span className="text-steel-400 font-medium text-sm">
                      / {product.priceUnit}
                    </span>
                  )}
                </div>

                {/* Stock badge */}
                <div>
                  <span className={cn(isInStock ? 'badge-in-stock' : 'badge-sold-out', 'text-sm')}>
                    <span
                      className={cn(
                        'w-2 h-2 rounded-full',
                        isInStock ? 'bg-green-500' : 'bg-red-500'
                      )}
                    />
                    {isInStock ? 'In Stock' : 'Sold Out'}
                    {isInStock && product.quantity > 0 && (
                      <span className="text-green-600/70 ml-1">
                        ({product.quantity.toLocaleString()} available)
                      </span>
                    )}
                  </span>
                </div>

                {/* Specs */}
                {product.specs && (
                  <div className="p-4 bg-steel-50 rounded-xl border border-steel-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Layers size={16} className="text-aqua-500" />
                      <span className="font-heading font-semibold text-sm text-navy-500">
                        Specifications
                      </span>
                    </div>
                    <p className="text-steel-600 text-sm leading-relaxed">
                      {product.specs}
                    </p>
                  </div>
                )}

                {/* Description */}
                {product.description && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Info size={16} className="text-aqua-500" />
                      <span className="font-heading font-semibold text-sm text-navy-500">
                        Description
                      </span>
                    </div>
                    <p className="text-steel-600 text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                )}

                {/* Usage info */}
                {product.usageInfo && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Wrench size={16} className="text-copper-500" />
                      <span className="font-heading font-semibold text-sm text-navy-500">
                        Usage &amp; Applications
                      </span>
                    </div>
                    <p className="text-steel-600 text-sm leading-relaxed">
                      {product.usageInfo}
                    </p>
                  </div>
                )}

                {/* Color swatches */}
                {product.colors?.length > 0 && (
                  <div>
                    <span className="font-heading font-semibold text-sm text-navy-500 mb-2 block">
                      Available Colors
                      {selectedColor && (
                        <span className="ml-2 font-normal text-steel-500">
                          — {selectedColor}
                        </span>
                      )}
                    </span>
                    <div className="flex items-center gap-3">
                      {product.colors.map((color) => {
                        const isSelected = selectedColor === color.name;
                        return (
                          <div
                            key={color.hex}
                            className="group relative flex flex-col items-center"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedColor((prev) =>
                                  prev === color.name ? '' : color.name
                                )
                              }
                              className={cn(
                                'w-8 h-8 rounded-full border-2 border-white shadow-md cursor-pointer transition-transform',
                                isSelected
                                  ? 'ring-2 ring-aqua-500 scale-110'
                                  : 'ring-1 ring-steel-200 hover:scale-105'
                              )}
                              style={{ backgroundColor: color.hex }}
                              aria-label={`Color: ${color.name}`}
                              aria-pressed={isSelected}
                            />
                            {/* Tooltip */}
                            <span className="absolute -bottom-7 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs font-medium text-navy-500 bg-white px-2 py-0.5 rounded shadow whitespace-nowrap pointer-events-none">
                              {color.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* CTA buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setEnquiryModalOpen(true)}
                    className="btn-primary flex-1 justify-center"
                    aria-label={`Enquire about ${product.name} on WhatsApp`}
                  >
                    <MessageCircle size={18} />
                    Enquire on WhatsApp
                  </button>
                  <a
                    href={`tel:${(settings.phoneNumber || '').replace(/\s/g, '')}`}
                    className="btn-secondary flex-1 justify-center"
                    aria-label={`Call to order ${product.name}`}
                  >
                    <Phone size={18} />
                    Call to Order
                  </a>
                </div>
              </motion.div>
            </div>

            {/* 3D / AR Viewer Section */}
            {(hasModel || product.model3D?.status !== 'none') && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-16"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-aqua-50 flex items-center justify-center">
                    <Box size={20} className="text-aqua-500" />
                  </div>
                  <div>
                    <h2 className="font-heading font-bold text-xl text-navy-500">
                      3D &amp; AR Experience
                    </h2>
                    <p className="text-steel-400 text-sm">
                      Interact with the 3D model or view in your space
                    </p>
                  </div>
                </div>
                <ModelViewer
                  glbUrl={product.model3D?.glbUrl}
                  usdzUrl={product.model3D?.usdzUrl}
                  posterUrl={product.model3D?.posterUrl}
                  productName={product.name}
                  annotations={product.model3D?.annotations || []}
                  workingDemoUrl={product.model3D?.workingDemoUrl}
                />
              </motion.div>
            )}
          </div>
        </section>
      </motion.div>

      <WhatsAppEnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        product={product}
        whatsappNumber={settings.whatsappNumber}
        selectedColor={selectedColor}
      />
    </>
  );
}
