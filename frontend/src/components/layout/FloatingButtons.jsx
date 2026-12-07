import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { useSettingsStore } from '@/store';
import { useIsMobile } from '@/hooks';
import { getWhatsAppUrl } from '@/utils';

export default function FloatingButtons() {
  const { settings } = useSettingsStore();
  const isMobile = useIsMobile();

  return (
    <>
      {/* Floating WhatsApp button — all pages, bottom-right */}
      <motion.a
        href={getWhatsAppUrl(settings.whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 sm:w-16 sm:h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
      </motion.a>

      {/* Mobile sticky call bar */}
      <AnimatePresence>
        {isMobile && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-30 bg-navy text-white safe-bottom md:hidden"
          >
            <a
              href={`tel:${(settings.phoneNumber || '').replace(/\s+/g, '')}`}
              className="flex items-center justify-center gap-2 py-3 px-4 font-heading font-semibold text-sm hover:bg-navy-400 transition-colors min-h-[44px]"
              aria-label={`Call ${settings.phoneNumber}`}
            >
              <Phone className="w-4 h-4" />
              Call Now — {settings.phoneNumber}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

