import React from 'react';
import { STATS } from '../constants';
import { motion } from 'framer-motion';

const Stats: React.FC = () => {
  return (
    <section className="py-20 relative bg-black border-y border-white/5">
      {/* Mesh grid background */}
      <div className="absolute inset-0 opacity-10" style={{ 
        backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', 
        backgroundSize: '40px 40px' 
      }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center group"
            >
              <div className="text-4xl md:text-6xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors duration-300 font-mono">
                {stat.value}<span className="text-orange-500 text-2xl md:text-4xl align-top">{stat.suffix}</span>
              </div>
              <div className="h-1 w-12 bg-white/20 mx-auto mb-4 group-hover:w-full group-hover:bg-orange-500 transition-all duration-500"></div>
              <p className="text-gray-400 uppercase tracking-widest text-xs font-semibold">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;