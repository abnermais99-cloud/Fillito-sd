import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import SectionTitle from './SectionTitle';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-[#020617] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-orange-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side with Parallax Effect */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-lg overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2670&auto=format&fit=crop" 
                alt="Construction Worker" 
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-orange-600/10 mix-blend-overlay"></div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -right-8 bg-black/80 backdrop-blur-xl border border-orange-500/30 p-6 rounded-lg shadow-[0_0_30px_rgba(234,88,12,0.2)] max-w-xs"
            >
              <div className="flex items-center gap-4">
                <ShieldCheck className="text-orange-500 w-10 h-10" />
                <div>
                  <h4 className="text-3xl font-bold text-white">75 Anos</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-widest">Experiência Comprovada</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <SectionTitle subtitle="Sobre Nós" title="Tradição e Inovação" align="left" />
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              A <strong className="text-white">Filitto Engenharia</strong> é uma empresa consolidada no mercado da construção civil. Desde 1950, dedicamo-nos exclusivamente ao desenvolvimento de projetos de impermeabilização e execução de sistemas de alta complexidade.
            </p>
            
            <p className="text-gray-400 leading-relaxed mb-8">
              Atuamos nos mais variados segmentos, oferecendo soluções definitivas para construtoras, indústrias, condomínios e residências. Nosso foco é eliminar infiltrações, vazamentos e umidade, garantindo a salubridade e a longevidade da sua estrutura.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Projetos em conformidade com NBR",
                "Equipe técnica certificada",
                "Materiais de primeira linha",
                "Tecnologia BIM"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
                  <span className="text-sm font-medium text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;