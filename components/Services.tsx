import React from 'react';
import { SERVICES } from '../constants';
import SectionTitle from './SectionTitle';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="servicos" className="py-24 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="Nossas Soluções" title="Engenharia de Ponta a Ponta" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm overflow-hidden"
            >
              {/* Glow Effect on Hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600 to-purple-600 opacity-0 group-hover:opacity-20 transition duration-500 blur-lg"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
                  <service.icon className="text-white w-8 h-8" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 mb-8 h-12">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <a 
                    href="#contatos" 
                    onClick={(e) => handleScroll(e, '#contatos')}
                    className="text-orange-500 font-semibold text-sm uppercase tracking-wider flex items-center gap-2 group-hover:gap-4 transition-all"
                  >
                    Saiba Mais <span className="text-lg">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;