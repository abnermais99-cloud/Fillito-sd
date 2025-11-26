import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">FILITTO ENGENHARIA</h2>
        <p className="text-gray-500 text-sm mb-6">Impermeabilização e Projetos de Alta Performance</p>
        
        <div className="flex justify-center gap-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">LinkedIn</a>
          <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Instagram</a>
          <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Facebook</a>
        </div>

        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} Filitto Engenharia. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;