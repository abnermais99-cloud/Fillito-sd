import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop" 
          alt="Construction Site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#020617]"></div>
        {/* Grid Overlay for "Tech" feel */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="container relative z-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 border border-orange-500/50 rounded-full bg-orange-500/10 text-orange-400 text-sm font-semibold tracking-wider mb-6 backdrop-blur-md">
            ENGENHARIA AVANÇADA
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            FILITTO <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">IMPERMEABILIZAÇÃO</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
            Protegendo o seu patrimônio com tecnologia de ponta e 75 anos de expertise. Soluções definitivas para indústrias, condomínios e grandes obras.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a 
              href="#contatos"
              onClick={(e) => handleScroll(e, '#contatos')}
              className="group relative px-8 py-4 bg-orange-600 text-white font-bold rounded overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]"
            >
              <span className="relative z-10">SOLICITAR ORÇAMENTO</span>
              <div className="absolute inset-0 h-full w-full scale-0 rounded transition-all duration-300 group-hover:scale-100 group-hover:bg-orange-700/80"></div>
            </a>
            
            <a 
              href="#servicos"
              onClick={(e) => handleScroll(e, '#servicos')}
              className="px-8 py-4 border border-white/20 text-white font-medium rounded hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              NOSSOS SERVIÇOS
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;