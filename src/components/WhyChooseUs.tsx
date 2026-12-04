import { Shield, Sparkles, TrendingUp, Handshake } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'Title Diligence & Registered Deeds',
      description: 'Buy residential plots in Danapur with guidance through registered sale deeds (Kewala), Bihar Bhumi Khatiyan and Jamabandi records, and Circle Office mutation.',
      icon: Shield
    },
    {
      title: 'Plotted Development in Danapur Corridor',
      description: 'Our Shivala More plotted development near Danapur is planned with perimeter boundary walls, 30–40ft internal roads, drainage, and gated entry security.',
      icon: Sparkles
    },
    {
      title: 'Danapur Real Estate Growth Belt',
      description: 'Strategic property investment in Patna along the Danapur-Bihta elevated corridor, AIIMS Patna outer ring road, and Bihta educational zone.',
      icon: TrendingUp
    },
    {
      title: 'Residential Land Investment in Bihar',
      description: 'Support with legal document collation for plot purchase and construction loan applications through nationalized and private banks across Bihar.',
      icon: Handshake
    }
  ];

  return (
    <section id="why-us" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 p-6 sm:p-8 md:p-12 glass">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <p className="accent-gold font-bold uppercase tracking-widest text-sm mb-3">Our Approach</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Why Choose JameenWale for Buying <span className="italic accent-gold">Residential Plots in Danapur?</span>
            </h2>
            <p className="text-white/80 mb-8 leading-relaxed max-w-lg font-light">
              We bring transparency, structured layout planning, and local Danapur real estate knowledge together. Whether you want to buy residential plots in Danapur for immediate homebuilding or evaluate residential land investment in Bihar, JameenWale helps you verify revenue records, inspect plot boundaries in person, and plan sound property investment in Patna.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {reasons.map((reason, idx) => {
                const Icon = reason.icon;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex flex-col"
                  >
                    <div className="w-12 h-12 rounded-sm bg-white/5 flex items-center justify-center mb-4 border border-white/10 group-hover:border-gold transition-colors">
                      <Icon className="w-6 h-6 accent-gold" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{reason.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed max-w-xs">{reason.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-sm overflow-hidden shadow-2xl border border-white/10 bg-slate-800/80"
          >
            <picture>
              <source srcSet="/land-investment-patna.webp" type="image/webp" />
              <img 
                src="/land-investment-patna.jpg" 
                alt="Land investment opportunities in Patna" 
                width="900"
                height="645"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </picture>
            {/* Overlay Gradient card */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/80 to-transparent p-8 pt-32">
              <p className="text-white font-serif italic text-2xl mb-2">
                "Where unparalleled luxury meets everyday comfort."
              </p>
              <p className="accent-gold mt-2 font-bold uppercase tracking-widest text-xs">The Director's Vision</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
