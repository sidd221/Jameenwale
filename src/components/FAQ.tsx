import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ChevronDown, 
  HelpCircle, 
  PhoneCall, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

interface FAQItem {
  id: number;
  category: 'all' | 'legal' | 'investment' | 'location' | 'financing';
  question: string;
  answer: React.ReactNode;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    category: 'location',
    question: "Where can I find plots for sale in Danapur?",
    answer: (
      <div className="space-y-2">
        <p>
          You can find residential plots for sale in Danapur and its nearby Shivala More growth corridor through JameenWale. Our flagship plotted society, Embassy Capital, sits along the Danapur-Bihta elevated corridor, about 7 to 10 minutes from Saguna More and Danapur Railway Station, with convenient access from Danapur Khagaul Road, RPS More, and Gola Road.
        </p>
        <p className="text-xs text-white/60">
          Explore details on our{' '}
          <Link to="/plots-for-sale-in-danapur" className="text-gold underline hover:text-white">
            Plots for Sale in Danapur
          </Link>{' '}
          and{' '}
          <Link to="/plots-in-shivala-patna" className="text-gold underline hover:text-white">
            Embassy Capital Shivala More
          </Link>{' '}
          pages.
        </p>
      </div>
    )
  },
  {
    id: 2,
    category: 'financing',
    question: "What is the price of residential plots in Danapur?",
    answer: (
      <div className="space-y-2">
        <p>
          At JameenWale, residential plots near Danapur at Embassy Capital (Shivala More) start from ₹21 Lakh for an 800 sq.ft plot, with larger 1,000 to 2,400+ sq.ft options available. Final pricing varies based on plot dimensions, road frontage width, corner positioning, and exact block location within the project layout. Contact our office for current availability and rate sheets.
        </p>
      </div>
    )
  },
  {
    id: 3,
    category: 'legal',
    question: "How can I buy land in Danapur, Patna?",
    answer: (
      <div className="space-y-2">
        <p>
          To buy land in Danapur, Patna with JameenWale, start by scheduling a guided physical site inspection with our Rupaspur office team. Once you select a demarcated plot, review the 30-year chain of sale deeds (Kewala), Bihar Bhumi Jamabandi records, and non-encumbrance documents with your legal advisor before completing stamp duty registration and Circle Office Dakhil-Kharij mutation.
        </p>
      </div>
    )
  },
  {
    id: 4,
    category: 'location',
    question: "Are gated community plots available in Danapur?",
    answer: (
      <div className="space-y-2">
        <p>
          Yes, gated community plots are available in the Danapur-Shivala More corridor through Embassy Capital. The plotted development features perimeter boundary walls, guarded entry gates, CCTV surveillance, 30ft to 40ft wide internal roads, underground drainage, electricity infrastructure, and demarcated plot corners, offering families a structured residential environment close to Saguna More and Bailey Road.
        </p>
      </div>
    )
  },
  {
    id: 5,
    category: 'investment',
    question: "Is Danapur a good location for property investment?",
    answer: (
      <div className="space-y-2">
        <p>
          Danapur is widely regarded as one of West Patna’s active residential corridors for property investment. Ongoing infrastructure such as the Danapur-Bihta elevated road, proximity to Danapur Railway Station, Saguna More, Gola Road, RPS More, and the upcoming Bihta civil airport expansion supports steady residential demand from homebuilders and long-term land investors.
        </p>
      </div>
    )
  },
  {
    id: 6,
    category: 'legal',
    question: "What documents should I check before buying land?",
    answer: (
      <div className="space-y-2">
        <p>
          Before purchasing any residential plot in Bihar, check the Registered Sale Deed (Kewala) with a 30-year chain of deeds, Khatiyan extract, online Jamabandi records on the Bihar Bhumi portal, up-to-date Lagaan revenue receipts, Land Possession Certificate (LPC), and an encumbrance certificate. We strongly advise independent verification through a qualified local property lawyer prior to registration.
        </p>
        <p className="text-xs text-white/60">
          Review our step-by-step{' '}
          <Link to="/land-buying-checklist-bihar" className="text-gold underline hover:text-white">
            Bihar Land Buying Checklist
          </Link>{' '}
          for full verification guidance.
        </p>
      </div>
    )
  },
  {
    id: 7,
    category: 'location',
    question: "Where can I find residential plots in Rajgir?",
    answer: (
      <div className="space-y-2">
        <p>
          JameenWale offers residential plots in Rajgir through our secondary township project, Seven Crown, located in Silao along the Rajgir-Nalanda corridor. Starting from ₹22 Lakh for 900 sq.ft, the plotted layout provides gated perimeter demarcation, paved internal roads, and highway connectivity near Nalanda University and Rajgir’s key tourism landmarks, ideal for second homes or long-term land holding.
        </p>
        <p className="text-xs text-white/60">
          View layout details on our{' '}
          <Link to="/plots-for-sale-in-rajgir" className="text-gold underline hover:text-white">
            Plots for Sale in Rajgir
          </Link>{' '}
          page.
        </p>
      </div>
    )
  },
  {
    id: 8,
    category: 'investment',
    question: "How can I book a site visit with JameenWale?",
    answer: (
      <div className="space-y-2">
        <p>
          You can book a guided site visit seven days a week between 8:00 AM and 8:00 PM by calling our helpline at +91 6287220163, sending a WhatsApp inquiry to +91 7979098902, or filling out any enquiry form on this website. You can also visit our office at 5th Floor, Leads Tower, Rupaspur, Digha Danapur Nahar Road, Patna.
        </p>
      </div>
    )
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'all') return faqData;
    return faqData.filter(faq => faq.category === selectedCategory);
  }, [selectedCategory]);

  const toggleOption = (id: number) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden" aria-label="Frequently Asked Questions">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-gold/15 text-gold border border-gold/30 mb-3">
            <HelpCircle className="w-3.5 h-3.5" /> Clarity & Transparency
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
            Frequently Asked <span className="text-gold italic font-normal">Questions</span>
          </h2>
          <p className="text-white/70 text-sm md:text-base mt-3 font-light leading-relaxed">
            Everything you need to know about plots for sale in Danapur, Patna, legal title checks, site visits, and secondary plots in Rajgir, Bihar.
          </p>
        </div>

        {/* Centered Category Filter Pills */}
        <div className="flex items-center justify-center mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All FAQs' },
              { id: 'legal', label: 'Legal & Title' },
              { id: 'investment', label: 'Investment & ROI' },
              { id: 'location', label: 'Locations & Plots' },
              { id: 'financing', label: 'Loans & EMI' },
            ].map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setSelectedCategory(tab.id);
                    setOpenIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'bg-gold text-black shadow-lg shadow-gold/20 scale-105'
                      : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openIndex === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? 'bg-white/5 border-gold/50 shadow-[0_0_25px_rgba(197,168,128,0.15)]' 
                      : 'bg-[#0f172a]/80 border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleOption(faq.id)}
                    className="w-full p-5 sm:p-6 flex items-center justify-between text-left focus:outline-none gap-4 group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-gold text-black' : 'bg-white/5 text-gold border border-white/10 group-hover:border-gold/40'
                      }`}>
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <h3 className={`text-base sm:text-lg font-bold tracking-tight transition-colors ${
                        isOpen ? 'text-gold' : 'text-white group-hover:text-gold'
                      }`}>
                        {faq.question}
                      </h3>
                    </div>

                    <div className={`p-2 rounded-full transition-transform duration-300 shrink-0 ${
                      isOpen ? 'bg-gold/20 text-gold rotate-180' : 'bg-white/5 text-white/50 group-hover:text-white'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm text-white/80 leading-relaxed font-light border-t border-white/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10">
              <p className="text-sm text-white/60">No questions matched your search term.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                }}
                className="mt-3 text-xs text-gold font-bold underline"
              >
                Reset filter
              </button>
            </div>
          )}
        </div>

        {/* Bottom Help CTA Box */}
        <div className="mt-12 rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-gold/10 via-[#0f172a] to-gold/10 border border-gold/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold/20 text-gold flex items-center justify-center shrink-0 border border-gold/40">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white tracking-tight">
                Have a specific question about property registration or plot rates?
              </h4>
              <p className="text-xs text-white/60 font-light mt-0.5">
                Our senior legal & investment advisors are available 24/7 to assist you.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto justify-center">
            <a
              href="tel:+916287220163"
              className="px-6 py-3.5 rounded-lg bg-gold hover:opacity-90 text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-gold/20"
            >
              <PhoneCall className="w-4 h-4" /> Call Advisor
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
