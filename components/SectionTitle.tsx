import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  subtitle: string;
  title: string;
  align?: 'left' | 'center';
}

const SectionTitle: React.FC<Props> = ({ subtitle, title, align = 'center' }) => {
  return (
    <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-orange-500 font-bold tracking-[0.2em] text-sm uppercase mb-2 block"
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-3xl md:text-5xl font-bold text-white relative inline-block"
      >
        {title}
        {/* Decorative underline */}
        <span className="absolute -bottom-4 left-0 w-1/3 h-1 bg-gradient-to-r from-orange-500 to-transparent"></span>
      </motion.h2>
    </div>
  );
};

export default SectionTitle;