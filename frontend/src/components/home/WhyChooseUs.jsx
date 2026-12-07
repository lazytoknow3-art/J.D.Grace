import { motion } from 'framer-motion';
import { Truck, CheckCircle2, Box, Sparkles, Award, ShieldAlert, Cpu, Globe2 } from 'lucide-react';
import { useCounter, useInView } from '@/hooks';

const reasons = [
  {
    icon: Box,
    title: 'Direct Wholesale & Bulk Supply',
    desc: 'Volume tier pricing directly from manufacturing plants, eliminating distributor markups for contractors and developers.',
    badge: 'Tier 1 Rates'
  },
  {
    icon: CheckCircle2,
    title: 'Rigorous Hydrostatic Testing',
    desc: 'Every single extrusion batch undergoes hydrostatic burst testing, tensile elongation checks, and 100% opacity verification.',
    badge: 'Zero Defect'
  },
  {
    icon: Cpu,
    title: 'Custom Sizes & SDR Grades',
    desc: 'Tailored wall-thickness, bespoke coil lengths, and specific SDR pressure classes extruded for custom infrastructure contracts.',
    badge: 'On-Demand'
  },
  {
    icon: Truck,
    title: 'Pan-Region Express Logistics',
    desc: 'Dedicated fleet and network hubs guaranteeing rapid dispatch across all industrial zones, ports, and construction sites.',
    badge: '48hr Dispatch'
  },
];

const certifications = [
  { name: 'ISO 9001:2015', label: 'Quality Management System', code: 'Lic. No. QM/2024-911' },
  { name: 'BIS / IS 4985', label: 'Unplasticized PVC Pipes', code: 'CM/L-8291044' },
  { name: 'ASTM D2846', label: 'Chlorinated PVC (CPVC)', code: 'Standard Spec' },
  { name: 'ISO 14001:2015', label: 'Environmental Management', code: 'Certified Green' },
];

export default function WhyChooseUs() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  const yearsCount = useCounter(28, 2000, inView);
  const productsCount = useCounter(450, 2000, inView);
  const clientsCount = useCounter(3200, 2000, inView);
  const citiesCount = useCounter(180, 2000, inView);

  return (
    <section className="section-padding bg-white relative overflow-hidden" ref={ref}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy/5 text-navy text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-copper" />
            The Industrial Standard
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-navy mb-4"
          >
            Why Industry Leaders Rely On Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-steel-600 text-base sm:text-lg"
          >
            We combine high-volume output with precision German extrusion tooling, guaranteeing hydraulic efficiency and durability under harsh environments.
          </motion.p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-slate-50 border border-steel-100 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:border-aqua/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center">
                      <Icon className="w-6 h-6 text-aqua" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-aqua/10 text-aqua-700">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-steel-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gradient-navy p-8 sm:p-12 text-white shadow-2xl mb-20 relative overflow-hidden"
        >
          {/* Subtle background wave */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(19,168,224,0.18),transparent_60%)] pointer-events-none" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative z-10 text-center">
            <div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-aqua mb-2">
                {yearsCount}+
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">Years In Manufacturing</div>
              <p className="text-xs text-steel-300 mt-1">Established 1998</p>
            </div>

            <div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white mb-2">
                {productsCount}+
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">Pipes, Valves &amp; Fittings</div>
              <p className="text-xs text-steel-300 mt-1">Full System Compatibility</p>
            </div>

            <div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-aqua mb-2">
                {clientsCount.toLocaleString()}+
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">Wholesale Clients</div>
              <p className="text-xs text-steel-300 mt-1">Contractors &amp; Plumbers</p>
            </div>

            <div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-copper mb-2">
                {citiesCount}+
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">Cities Delivered To</div>
              <p className="text-xs text-steel-300 mt-1">Pan-National Coverage</p>
            </div>
          </div>
        </motion.div>

        {/* Certifications & Compliance Strip */}
        <div className="border border-steel-200 rounded-2xl p-6 sm:p-8 bg-slate-50">
          <div className="text-center mb-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-steel-500">
              National &amp; Global Certification Badges
            </h4>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-white rounded-xl p-4 border border-steel-200/80 shadow-sm flex items-center gap-3.5 hover:border-aqua/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm text-navy">{cert.name}</div>
                  <div className="text-xs text-steel-600">{cert.label}</div>
                  <div className="text-[10px] font-mono text-steel-400 mt-0.5">{cert.code}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

