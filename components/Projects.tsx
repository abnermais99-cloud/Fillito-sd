import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Building2, Factory, Home, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "Residencial Skyline",
    category: "Condomínio de Alto Padrão",
    description: "Impermeabilização completa de lajes de cobertura e áreas úmidas utilizando sistema de manta asfáltica dupla.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop",
    icon: Building2
  },
  {
    title: "Complexo Industrial Alpha",
    category: "Impermeabilização Industrial",
    description: "Recuperação estrutural e impermeabilização de reservatórios com membranas de poliuretano de alta resistência química.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
    icon: Factory
  },
  {
    title: "Edifício Horizon",
    category: "Retrofit e Manutenção",
    description: "Diagnóstico e correção de infiltrações em fachada e subsolo com injeção de gel acrílico.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1000&auto=format&fit=crop",
    icon: Home
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projetos" className="py-24 bg-black relative overflow-hidden">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
       
      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle subtitle="Portfólio" title="Projetos em Destaque" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <project.icon className="text-orange-500 w-5 h-5" />
                    <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">{project.category}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  
                  <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-white font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    Ver Detalhes <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500/50 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;