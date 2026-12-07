import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Minus, Plus, Package, Send } from 'lucide-react';
import { formatPrice, getWhatsAppUrl, cn } from '@/utils';

const QUICK_QUANTITIES = [10, 25, 50, 100, 500];

export default function WhatsAppEnquiryModal({
  isOpen,
  onClose,
  product,
  whatsappNumber,
  selectedColor = '',
}) {
  const [quantity, setQuantity] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  // Reset form and focus quantity field whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setQuantity('');
      setCustomNote('');
      setError('');
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
    document.body.style.overflow = '';
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!product) return null;

  const unitLabel = product.priceUnit
    ? product.priceUnit.replace(/^per\s+/i, '').trim()
    : 'units';

  const numericQty = Number(quantity);
  const isValidQty = quantity !== '' && !Number.isNaN(numericQty) && numericQty >= 1;

  const handleStep = (delta) => {
    const current = isValidQty ? Math.floor(numericQty) : 0;
    const next = Math.max(1, current + delta);
    setQuantity(String(next));
    setError('');
  };

  const handleQuantityChange = (e) => {
    const val = e.target.value;
    if (val === '' || /^\d+$/.test(val)) {
      setQuantity(val);
      if (error) setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidQty) {
      setError('Please enter the required quantity (minimum 1).');
      inputRef.current?.focus();
      return;
    }

    const whatsappUrl = getWhatsAppUrl(whatsappNumber, product.name, {
      quantity: Math.floor(numericQty),
      unit: product.priceUnit,
      price: product.price ? formatPrice(product.price) : '',
      specs: product.specs,
      color: selectedColor,
      customNote,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-enquiry-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-900/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-steel-100 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-navy text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#25D366]/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <h2
                    id="whatsapp-enquiry-title"
                    className="font-heading font-bold text-base sm:text-lg leading-tight"
                  >
                    Enquire on WhatsApp
                  </h2>
                  <p className="text-xs text-steel-200">
                    Specify quantity to send your enquiry
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-steel-200 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5" noValidate>
              {/* Selected Product Summary */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-steel-50 border border-steel-100">
                <div className="w-10 h-10 rounded-lg bg-aqua-50 text-aqua-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Package className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-aqua-600">
                    {product.category}
                  </span>
                  <h3 className="font-heading font-bold text-sm text-navy-500 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs text-steel-500 mt-0.5">
                    {formatPrice(product.price)}
                    {product.priceUnit ? ` / ${product.priceUnit}` : ''}
                    {selectedColor ? ` • Color: ${selectedColor}` : ''}
                  </p>
                </div>
              </div>

              {/* Quantity Input */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="enquiry-quantity"
                    className="block text-sm font-semibold text-navy-500"
                  >
                    Required Quantity <span className="text-red-500">*</span>
                  </label>
                  <span className="text-xs font-medium text-steel-500">
                    Unit: {unitLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    className="w-11 h-11 rounded-lg border border-steel-200 flex items-center justify-center text-navy-500 hover:bg-steel-50 active:bg-steel-100 transition-colors shrink-0"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <input
                    ref={inputRef}
                    id="enquiry-quantity"
                    type="text"
                    inputMode="numeric"
                    placeholder={`Enter quantity (${unitLabel})`}
                    value={quantity}
                    onChange={handleQuantityChange}
                    className={cn(
                      'input-field text-center font-heading font-bold text-base',
                      error && 'border-red-400 focus:ring-red-400'
                    )}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    className="w-11 h-11 rounded-lg border border-steel-200 flex items-center justify-center text-navy-500 hover:bg-steel-50 active:bg-steel-100 transition-colors shrink-0"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Quick quantity chips */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                  <span className="text-xs text-steel-400 mr-1">Quick select:</span>
                  {QUICK_QUANTITIES.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setQuantity(String(preset));
                        setError('');
                      }}
                      className={cn(
                        'px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors',
                        numericQty === preset
                          ? 'bg-aqua-500 text-white border-aqua-500'
                          : 'bg-white text-steel-600 border-steel-200 hover:border-aqua-400 hover:text-aqua-600'
                      )}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                {error && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>
                )}

                {/* Estimated total */}
                {isValidQty && product.price > 0 && (
                  <div className="mt-3 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200/80 flex items-center justify-between text-xs">
                    <span className="text-emerald-800 font-medium">
                      Estimated Value ({Math.floor(numericQty)} {unitLabel}):
                    </span>
                    <span className="font-heading font-bold text-sm text-emerald-700">
                      {formatPrice(Math.floor(numericQty) * product.price)}
                    </span>
                  </div>
                )}
              </div>

              {/* Optional Custom Note */}
              <div>
                <label
                  htmlFor="enquiry-note"
                  className="block text-sm font-medium text-navy-500 mb-1.5"
                >
                  Additional Message{' '}
                  <span className="text-xs font-normal text-steel-400">(Optional)</span>
                </label>
                <textarea
                  id="enquiry-note"
                  rows={2}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Delivery location, preferred schedule, or specific requirements..."
                  className="input-field resize-none text-sm py-2.5"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-ghost flex-1 border border-steel-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-[1.5] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-heading font-semibold text-sm text-white bg-[#25D366] hover:bg-[#1ebe5d] active:scale-[0.99] shadow-md transition-all min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

