import { motion } from 'motion/react';
import { MapPin, ArrowRight, Download, Trees } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackBrochureDownload } from '../utils/analytics';

export default function RajgirSection() {
  return (
    <section id="rajgir" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-3xl">
            <p className="accent-gold font-bold uppercase tracking-widest text-sm mb-3 inline-flex items-center gap-2">
              <Trees className="w-4 h-4 text-gold" /> Secondary Location • Nalanda Corridor
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Explore Residential Plots for Sale in <span className="italic accent-gold">Rajgir, Bihar</span>
            </h2>
            <p className="mt-4 text-white/75 leading-relaxed font-light">
              Alongside our primary Danapur portfolio, JameenWale offers residential plots in Rajgir for buyers seeking peaceful second homes or long-term land for sale in Rajgir Bihar. Our Seven Crown plotted layout in Silao provides investment plots in Rajgir with road access along the tourism and Nalanda University belt.
            </p>
          </div>
          <Link
            to="/plots-for-sale-in-rajgir"
            className="shrink-0 px-6 py-3 rounded-sm bg-white/10 hover:bg-gold hover:text-black border border-white/20 text-white text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2"
          >
            View All Rajgir Plots <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Single Horizontal Secondary Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass overflow-hidden rounded-xl border border-white/10 grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Image */}
          <Link to="/plots-for-sale-in-rajgir" className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px] overflow-hidden block border-b lg:border-b-0 lg:border-r border-white/10 group">
            <picture>
              <source srcSet="/plots-for-sale-rajgir.webp" type="image/webp" />
              <img
                src="/plots-for-sale-rajgir.jpg"
                alt="Residential plots for sale in Rajgir Bihar"
                width="800"
                height="1030"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-90"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-black/70 text-gold backdrop-blur-md border border-gold/30">
                Nalanda Tourism Corridor
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-black/70 text-gold backdrop-blur-md border border-gold/30">
                Green Eco-Living
              </span>
            </div>
          </Link>

          {/* Details */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center text-white/60 text-xs mb-2 font-semibold uppercase tracking-widest">
                <MapPin className="w-3.5 h-3.5 mr-1.5 accent-gold shrink-0" />
                Silao, Rajgir, Nalanda, Bihar
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
                <Link to="/plots-for-sale-in-rajgir" className="hover:text-gold transition-colors">
                  Seven Crown – Eco-Living Plots in Rajgir
                </Link>
              </h3>
              <p className="text-sm text-gold/90 font-medium mb-4">
                Residential Land in Rajgir • Property in Rajgir Nalanda Corridor
              </p>
              <p className="text-sm text-white/75 leading-relaxed font-light mb-6">
                Looking for plots for sale in Rajgir away from urban congestion? Seven Crown offers planned residential land in Rajgir featuring boundary demarcation, paved internal roads, and clean title documentation near Nalanda University and Rajgir's scenic hill belt.
              </p>

              <div className="flex flex-wrap items-center gap-6 pb-6 mb-6 border-b border-white/10">
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-white/50">Starting Price</span>
                  <span className="text-xl font-bold text-white">₹22 L onwards</span>
                </div>
                <div className="border-l border-white/10 pl-6">
                  <span className="block text-[10px] uppercase tracking-widest text-white/50">Base Plot Size</span>
                  <span className="text-xl font-bold text-white">900 sq ft</span>
                </div>
                <div className="border-l border-white/10 pl-6">
                  <span className="block text-[10px] uppercase tracking-widest text-white/50">Ideal Use</span>
                  <span className="text-sm font-semibold text-gold">Second Homes &amp; Investment</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/plots-for-sale-in-rajgir"
                className="flex-1 py-3.5 px-5 bg-gold text-black rounded-sm font-bold uppercase tracking-wider text-xs flex items-center justify-center hover:opacity-90 transition-all text-center"
              >
                Explore Plots for Sale in Rajgir <ArrowRight className="w-4 h-4 ml-1.5 shrink-0" />
              </Link>
              <a
                href="/rajgir_brosher.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackBrochureDownload('Seven Crown Rajgir')}
                className="py-3.5 px-5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-sm font-bold uppercase tracking-wider text-xs flex items-center justify-center transition-colors text-center"
              >
                <Download className="w-4 h-4 mr-1.5 text-gold shrink-0" /> Rajgir Brochure
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
