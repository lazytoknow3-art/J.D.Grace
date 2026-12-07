import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Droplets } from 'lucide-react';
import { cn } from '@/utils';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const isHome = location.pathname === '/';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || !isHome
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-steel-100'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <nav
        className="container-custom flex items-center justify-between h-16 sm:h-18 lg:h-20"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 z-50 min-w-[44px] min-h-[44px]"
          aria-label="J.D.Grace Agency — Home"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-navy flex items-center justify-center">
            <Droplets className="w-5 h-5 sm:w-6 sm:h-6 text-aqua" />
          </div>
          <div>
            <span
              className={cn(
                'font-heading font-bold text-base sm:text-lg leading-tight transition-colors',
                scrolled || !isHome ? 'text-navy' : 'text-white'
              )}
            >
              J.D.Grace
            </span>
            <span
              className={cn(
                'block text-[10px] font-medium tracking-widest uppercase leading-none transition-colors',
                scrolled || !isHome ? 'text-steel' : 'text-steel-200'
              )}
            >
              Agency
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to ||
              (link.to === '/products' && location.pathname.startsWith('/products'));
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={cn(
                    'relative px-4 py-2 rounded-lg font-medium text-sm transition-colors min-h-[44px] flex items-center',
                    isActive
                      ? (scrolled || !isHome ? 'text-aqua-500' : 'text-aqua-300')
                      : (scrolled || !isHome ? 'text-navy-500 hover:text-aqua-500 hover:bg-aqua-50' : 'text-white/90 hover:text-white hover:bg-white/10')
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-aqua-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'md:hidden p-2 rounded-lg z-50 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors',
            isOpen
              ? 'text-navy'
              : (scrolled || !isHome ? 'text-navy hover:bg-steel-50' : 'text-white hover:bg-white/10')
          )}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-0 bg-white z-40 md:hidden"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex flex-col items-center justify-center h-full gap-2">
              {navLinks.map((link, i) => {
                const isActive = location.pathname === link.to;
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      to={link.to}
                      className={cn(
                        'block px-8 py-4 text-xl font-heading font-semibold rounded-xl transition-colors min-h-[44px]',
                        isActive ? 'text-aqua-500 bg-aqua-50' : 'text-navy-500 hover:bg-steel-50'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

