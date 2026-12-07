import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, ExternalLink, ArrowUpRight, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { useSettingsStore } from '@/store';
import { getWhatsAppUrl, getMailtoUrl, getGmailComposeUrl } from '@/utils';

export default function ContactPage() {
  const { settings } = useSettingsStore();
  const location = useLocation();

  // Read product enquiry name if navigated with state or query param
  const queryParams = new URLSearchParams(location.search);
  const enquiryProduct = queryParams.get('product') || location.state?.productName || '';

  const whatsappHref = getWhatsAppUrl(settings.whatsappNumber, enquiryProduct);
  const mailtoHref = getMailtoUrl(settings.gmail, enquiryProduct);
  const gmailWebHref = getGmailComposeUrl(settings.gmail, enquiryProduct);

  const contactMethods = [
    {
      id: 'whatsapp',
      name: 'Direct WhatsApp',
      label: 'Instant Response & Quotations',
      detail: settings.whatsappNumber?.trim().startsWith('+')
        ? settings.whatsappNumber.trim()
        : `+${settings.whatsappNumber}`,
      subtext: 'Average reply time: under 5 minutes during operational hours.',
      actionText: 'Chat on WhatsApp',
      href: whatsappHref,
      isExternal: true,
      color: '#25D366',
      bgGlow: 'hover:border-emerald-400 hover:shadow-emerald-100',
      icon: MessageCircle,
      badge: 'Fastest Reply',
    },
    {
      id: 'phone',
      name: 'Telephone Hotline',
      label: 'Wholesale & Project Enquiries',
      detail: settings.phoneNumber,
      subtext: 'Direct line to our technical dispatch & industrial sales team.',
      actionText: 'Tap to Call',
      href: `tel:${(settings.phoneNumber || '').replace(/\s+/g, '')}`,
      isExternal: false,
      color: '#13A8E0',
      bgGlow: 'hover:border-aqua-400 hover:shadow-aqua-100',
      icon: Phone,
      badge: 'Immediate Voice Support',
    },
    {
      id: 'gmail',
      name: 'Official Email (Gmail)',
      label: 'RFQ & Bill of Materials (BOM)',
      detail: settings.gmail,
      subtext: 'Send official purchase orders, tender specifications & tender bids.',
      actionText: 'Compose in Gmail',
      href: gmailWebHref,
      fallbackHref: mailtoHref,
      isExternal: true,
      color: '#EA4335',
      bgGlow: 'hover:border-red-400 hover:shadow-red-100',
      icon: Mail,
      badge: 'Formal Quotations',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Wholesale Sales | J.D.Grace Agency</title>
        <meta
          name="description"
          content="Reach our piping engineering and wholesale sales division directly via WhatsApp, phone, or email for instant commercial rates."
        />
      </Helmet>

      <div className="min-h-screen bg-slate-50 pt-28 pb-24 sm:pt-36 sm:pb-32 relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-aqua/5 rounded-full blur-3xl pointer-events-none -z-0" />

        <div className="container-custom max-w-5xl relative z-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy/5 text-navy text-xs font-semibold uppercase tracking-wider mb-3"
            >
              <Sparkles className="w-3.5 h-3.5 text-aqua" />
              Direct Factory Access
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-heading font-extrabold text-navy tracking-tight mb-4"
            >
              Contact Our Sales Team
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-steel-600 text-base sm:text-lg leading-relaxed"
            >
              We provide three dedicated direct contact channels for plumbers, contractors, project managers, and distributor buyers.
            </motion.p>

            {enquiryProduct && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-3.5 bg-aqua/10 border border-aqua/30 rounded-xl text-navy text-sm font-medium flex items-center justify-center gap-2"
              >
                <span>Enquiring for product:</span>
                <span className="font-bold text-aqua-700 bg-white px-2.5 py-0.5 rounded-md shadow-sm">
                  {enquiryProduct}
                </span>
              </motion.div>
            )}
          </div>

          {/* EXACTLY 3 Contact Cards: WhatsApp, Phone, Gmail */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.1 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className={`bg-white rounded-3xl p-8 border border-steel-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative group ${method.bgGlow}`}
                >
                  {/* Subtle water ripple background on hover */}
                  <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                    <span className="absolute -inset-full rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-700 blur-2xl"
                          style={{ backgroundColor: method.color }} />
                  </div>

                  <div>
                    {/* Top row with icon & badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${method.color}18`, color: method.color }}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {method.badge}
                      </span>
                    </div>

                    <h2 className="text-xl font-heading font-bold text-navy mb-1">
                      {method.name}
                    </h2>
                    <p className="text-xs font-semibold uppercase tracking-wider text-steel-500 mb-3">
                      {method.label}
                    </p>

                    <div className="text-lg font-mono font-bold text-navy py-2 px-3 bg-slate-50 rounded-xl border border-slate-200/60 mb-4 break-words">
                      {method.detail}
                    </div>

                    <p className="text-steel-600 text-xs leading-relaxed mb-6">
                      {method.subtext}
                    </p>
                  </div>

                  {/* Big Button */}
                  <div className="space-y-2">
                    <a
                      href={method.href}
                      target={method.isExternal ? '_blank' : undefined}
                      rel={method.isExternal ? 'noopener noreferrer' : undefined}
                      className="w-full py-4 px-6 rounded-xl font-heading font-bold text-sm text-white flex items-center justify-center gap-2 shadow-md hover:brightness-105 active:scale-[0.98] transition-all min-h-[48px]"
                      style={{ backgroundColor: method.color }}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{method.actionText}</span>
                      <ArrowUpRight className="w-4 h-4 ml-0.5" />
                    </a>

                    {method.fallbackHref && (
                      <a
                        href={method.fallbackHref}
                        className="w-full text-center block text-xs text-steel-500 hover:text-navy underline pt-1"
                      >
                        or open default email client (mailto)
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Operational Hours Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 border border-steel-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-aqua/10 text-aqua flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-navy text-sm">Factory &amp; Dispatch Operating Hours</h3>
                <p className="text-steel-500 text-xs">Monday – Saturday: 8:00 AM – 7:30 PM (IST) • 24/7 WhatsApp monitored</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Direct Support Online
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

