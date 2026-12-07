import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Flame, Waves, ShieldCheck, Wrench, Gauge } from 'lucide-react';

const categories = [
  {
    id: 'pvc',
    name: 'PVC Pipes',
    icon: Layers,
    description: 'High pressure pipes conforming to IS 4985 for irrigation, potable water, and infrastructure.',
    specs: 'OD: 20mm - 400mm | Class 1 to 6',
    color: 'from-blue-500/20 to-blue-600/30',
    accent: '#13A8E0',
    tag: 'IS 4985'
  },
  {
    id: 'cpvc',
    name: 'CPVC Pipes',
    icon: Flame,
    description: 'Hot & cold potable water distribution system handling temperatures up to 93°C with ASTM D2846.',
    specs: 'SDR 11 & SDR 13.5 | ½" to 2"',
    color: 'from-amber-500/20 to-amber-600/30',
    accent: '#C77D3A',
    tag: 'ASTM D2846'
  },
  {
    id: 'hdpe',
    name: 'HDPE Pipes',
    icon: Waves,
    description: 'Flexible PE 100 grade coils for underground distribution, borewells, and micro-irrigation.',
    specs: 'PN 2.5 to PN 16 | PE 100 Grade',
    color: 'from-cyan-500/20 to-cyan-600/30',
    accent: '#0B6586',
    tag: 'IS 4984'
  },
  {
    id: 'gi',
    name: 'GI Pipes',
    icon: ShieldCheck,
    description: 'Hot-dip galvanized heavy-gauge iron pipes for firefighting, structural and high-pressure fluid flow.',
    specs: 'Class A, B, C | ½" to 6"',
    color: 'from-slate-400/20 to-slate-500/30',
    accent: '#8D99AE',
    tag: 'IS 1239'
  },
  {
    id: 'fittings',
    name: 'Fittings & Joints',
    icon: Wrench,
    description: 'Precision molded elbows, tees, reducers, and couplings engineered for zero-leak jointing.',
    specs: 'Solvent & Threaded | All Sizes',
    color: 'from-orange-500/20 to-orange-600/30',
    accent: '#C77D3A',
    tag: 'IS 7834'
  },
  {
    id: 'valves',
    name: 'Industrial Valves',
    icon: Gauge,
    description: 'Full-bore brass ball valves, butterfly valves, and non-return valves tested to 25 bar.',
    specs: 'PN 10 to PN 25 | Brass & Cast Iron',
    color: 'from-emerald-500/20 to-emerald-600/30',
    accent: '#059669',
    tag: 'IS 14846'
  },
];

export default function WhatWeMake() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="section-padding bg-slate-50 relative overflow-hidden" id="what-we-make">
      {/* Background subtle decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-aqua/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl -z-10" />

      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-aqua/10 text-aqua-600 text-xs font-semibold uppercase tracking-wider mb-3"
          >
            Engineered For Excellence
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-navy mb-4"
          >
            What We Manufacture &amp; Supply
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-steel-600 text-base sm:text-lg"
          >
            Engineered piping systems crafted with virgin polymer compounds and aerospace-grade precision for long-lasting, leak-proof reliability.
          </motion.p>
        </div>

        {/* 6 Category Cards with pipe-fill hover effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((item, idx) => {
            const Icon = item.icon;
            const isHovered = hoveredIndex === idx;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative bg-white rounded-2xl p-7 border border-steel-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Pipe Fill Animation Progress Bar at bottom/card */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-steel-100 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-aqua to-blue-600"
                    initial={{ width: '0%' }}
                    animate={{ width: isHovered ? '100%' : '15%' }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                  />
                </div>

                {/* Ambient liquid glow on hover */}
                <div
                  className={`absolute -right-16 -top-16 w-36 h-36 rounded-full blur-2xl transition-opacity duration-500 pointer-events-none ${
                    isHovered ? 'opacity-30' : 'opacity-0'
                  }`}
                  style={{ backgroundColor: item.accent }}
                />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${item.accent}18` }}
                    >
                      <Icon className="w-7 h-7" style={{ color: item.accent }} />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-steel-50 text-steel-700 border border-steel-200">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-navy mb-2 group-hover:text-aqua transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-steel-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-xs text-steel-500 font-mono">
                    {item.specs}
                  </span>
                  <Link
                    to={`/products?category=${encodeURIComponent(item.name)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-aqua group-hover:translate-x-1 transition-all"
                  >
                    Catalog
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

