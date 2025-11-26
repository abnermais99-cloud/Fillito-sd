import React from 'react';
import { Mail, Phone, MapPin, Send, User } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { COMPANY_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contatos" className="py-24 bg-gradient-to-b from-[#020617] to-black relative">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="Fale Conosco" title="Inicie Seu Projeto" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
          
          {/* Info Side */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Informações de Contato</h3>
              <p className="text-gray-400 mb-10">
                Nossa equipe de engenheiros está pronta para analisar sua necessidade e fornecer a melhor solução técnica.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4 group">
                  <div className="p-3 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors border border-orange-500/20">
                    <User className="text-orange-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Responsável Técnico</p>
                    <p className="text-white text-lg">{COMPANY_INFO.contactName}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="p-3 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors border border-orange-500/20">
                    <Phone className="text-orange-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Telefone</p>
                    <p className="text-white text-lg">{COMPANY_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="p-3 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors border border-orange-500/20">
                    <Mail className="text-orange-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Email</p>
                    <p className="text-white text-lg">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="p-3 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors border border-orange-500/20">
                    <MapPin className="text-orange-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Localização</p>
                    <p className="text-white text-lg">{COMPANY_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
               <div className="w-full h-48 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all border border-white/10">
                  {/* Placeholder for Map - In a real app use Google Maps Embed */}
                  <img 
                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2669&auto=format&fit=crop" 
                    className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" 
                    alt="Map Location" 
                  />
               </div>
            </div>
          </div>

          {/* Form Side */}
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Nome</label>
                <input 
                  type="text" 
                  className="w-full bg-black/40 border border-white/10 rounded-lg p-4 text-white focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all outline-none placeholder:text-gray-600"
                  placeholder="Seu nome"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Telefone</label>
                <input 
                  type="tel" 
                  className="w-full bg-black/40 border border-white/10 rounded-lg p-4 text-white focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all outline-none placeholder:text-gray-600"
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Email</label>
              <input 
                type="email" 
                className="w-full bg-black/40 border border-white/10 rounded-lg p-4 text-white focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all outline-none placeholder:text-gray-600"
                placeholder="seu@email.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Mensagem</label>
              <textarea 
                rows={4}
                className="w-full bg-black/40 border border-white/10 rounded-lg p-4 text-white focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all outline-none placeholder:text-gray-600 resize-none"
                placeholder="Descreva sua necessidade..."
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-orange-600 text-white font-bold rounded-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-900/20 flex justify-center items-center gap-2 group"
            >
              ENVIAR MENSAGEM
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;