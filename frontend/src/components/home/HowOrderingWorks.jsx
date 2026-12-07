import { motion } from 'framer-motion';
import { Search, MessageSquareCode, Truck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  {
    step: '01',
    title: 'Browse & Inspect 3D Specs',
    description: 'Explore pipe schedules, wall thicknesses, pressure ratings, and inspect components interactively with full 3D rotation and AR view.',
    icon: Search,
    color: '#13A8E0',
  },
  {
    step: '02',
    title: 'Instant WhatsApp / Call Enquiry',
    description: 'Connect directly with technical sales to negotiate bulk tiers, project bundles, custom extrusions, and tax invoices in minutes.',
    icon: MessageSquareCode,
    color: '#C77D3A',
  },
  {
    step: '03',
    title: 'Swift Palletized Dispatch',
    description: 'Orders are quality-stamped, bundled with protective end-caps, loaded onto freight transport, and tracked directly to your jobsite.',
    icon: Truck,
    color: '#0B2545',
  },
];

export default function HowOrderingWorks() {
  return (
    <section className="section-padding bg-slate-100/70 border-t border-b border-steel-100">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-aqua-600 bg-aqua/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Seamless Wholesale Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
            How Wholesale Ordering Works
          </h2>
          <p className="text-steel-600 text-base">
            From technical specification inspection to doorstep site delivery in three streamlined stages.
          </p>
        </div>

        {/* 3 Step Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[18%] right-[18%] h-0.5 bg-gradient-to-r from-aqua via-copper to-navy -translate-y-12 z-0 opacity-40" />

          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative z-10 bg-white rounded-2xl p-8 border border-steel-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className="text-3xl font-heading font-extrabold"
                      style={{ color: item.color }}
                    >
                      {item.step}
                    </span>
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md"
                      style={{ backgroundColor: item.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-navy mb-3">
                    {item.title}
                  </h3>
                  <p className="text-steel-600 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-steel-500">
                  <span>Step {idx + 1} of 3</span>
                  <span className="text-aqua flex items-center gap-1">
                    Fast-Track <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-14 text-center">
          <Link
            to="/products"
            className="btn-primary text-base px-8 py-3.5 shadow-lg shadow-aqua/25"
          >
            Start Exploring Products
            <ArrowRight className="w-5 h-5 ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

