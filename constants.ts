import { ShieldCheck, Layers, Droplets, Ruler, Hammer, Building2 } from 'lucide-react';
import { NavItem, ServiceItem, StatItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contatos', href: '#contatos' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Projeto de Impermeabilização',
    description: 'Em conformidade com a ABNT NBR 9575/10 e NBR 15.575 (Norma de Desempenho).',
    icon: Ruler,
    details: [
      'Análise rigorosa do substrato',
      'Compatibilização de projetos',
      'Especificação técnica detalhada',
      'Detalhamento executivo em BIM'
    ]
  },
  {
    title: 'Execução de Sistemas',
    description: 'Mão de obra qualificada e garantia na entrega do serviço.',
    icon: Hammer,
    details: [
      'Sistemas Rígidos',
      'Sistemas Semi-flexíveis',
      'Sistemas Flexíveis',
      'Mantas e Membranas'
    ]
  },
  {
    title: 'Consultoria Técnica',
    description: 'Diagnóstico avançado de patologias em estruturas existentes.',
    icon: ShieldCheck,
    details: [
      'Identificação de infiltrações',
      'Laudos técnicos',
      'Planejamento corretivo',
      'Gestão de riscos'
    ]
  },
];

export const STATS: StatItem[] = [
  { value: '75', label: 'Anos de Experiência', suffix: '+' },
  { value: '415', label: 'Projetos em BIM', suffix: '+' },
  { value: '80', label: 'Tipos de Impermeabilização', suffix: '+' },
  { value: '100', label: 'Confiabilidade', suffix: '%' },
];

export const COMPANY_INFO = {
  phone: '+55 11 92126-4520',
  contactName: 'Ricardo Filitto',
  email: 'contato@filittoengenharia.com.br',
  address: 'Av. Paulista, 1000 - São Paulo, SP',
  foundationYear: 1950,
  historyYears: 75
};