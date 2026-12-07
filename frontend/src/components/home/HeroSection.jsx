import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import WaterAnimation from './WaterAnimation';
import WaterBackground from './WaterBackground';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      {/* Background effects */}
      <WaterBackground />

      {/* Content */}
      <div className="container-custom relative z-10 pt-20 pb-12 sm:pt-24 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-aqua-300 text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-aqua-400 rounded-full animate-pulse" />
              ISO 9001:2015 Certified Manufacturer
            </motion.div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 sm:mb-6">
              Premium Pipes{' '}
              <span className="text-gradient">&amp; Fittings</span>
            </h1>

            <p className="text-steel-200 text-base sm:text-lg lg:text-xl max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10 leading-relaxed">
              Industrial-grade PVC, CPVC, HDPE &amp; GI pipes, valves, and fittings.
              Quality-tested for plumbers, contractors, and distributors.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link to="/products" className="btn-primary text-base px-8 py-3.5 w-full sm:w-auto">
                View Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-outline border-white/30 text-white hover:bg-white/10 text-base px-8 py-3.5 w-full sm:w-auto">
                <Phone className="w-5 h-5" />
                Contact Us
              </Link>
            </div>
          </motion.div>

          {/* Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
            className="order-first lg:order-last"
          >
            <WaterAnimation />
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}

