import { 
  Car, Home, Heart, Plane, Bike, Smartphone, 
  Building2, Users, Truck, Briefcase, ShieldCheck, 
  Stethoscope, HardHat
} from 'lucide-react';
import { InsuranceProduct } from './types';

export const INDIVIDUAL_PRODUCTS: InsuranceProduct[] = [
  {
    id: 'auto',
    title: 'Seguro Auto',
    description: 'Proteção completa para seu veículo contra roubo, colisão e terceiros.',
    icon: Car,
    category: 'individual',
    popular: true
  },
  {
    id: 'life',
    title: 'Seguro de Vida',
    description: 'Tranquilidade financeira para você e sua família em momentos difíceis.',
    icon: Heart,
    category: 'individual',
    popular: true
  },
  {
    id: 'home',
    title: 'Residencial',
    description: 'Cuide do seu lar com coberturas para incêndio, roubo e danos elétricos.',
    icon: Home,
    category: 'individual'
  },
  {
    id: 'travel',
    title: 'Viagem',
    description: 'Viaje sem preocupações com assistência médica e extravio de bagagem.',
    icon: Plane,
    category: 'individual'
  },
  {
    id: 'device',
    title: 'Portáteis',
    description: 'Segurança para seu celular, notebook e tablet.',
    icon: Smartphone,
    category: 'individual'
  }
];

export const BUSINESS_PRODUCTS: InsuranceProduct[] = [
  {
    id: 'health-corp',
    title: 'Saúde Empresarial',
    description: 'Os melhores planos de saúde para seus colaboradores.',
    icon: Stethoscope,
    category: 'business',
    popular: true
  },
  {
    id: 'liability',
    title: 'Responsabilidade Civil',
    description: 'Proteção contra reclamações de terceiros e erros profissionais.',
    icon: ShieldCheck,
    category: 'business'
  },
  {
    id: 'fleet',
    title: 'Frota',
    description: 'Gestão e proteção unificada para os veículos da sua empresa.',
    icon: Truck,
    category: 'business'
  },
  {
    id: 'enterprise',
    title: 'Empresarial',
    description: 'Proteja o patrimônio do seu negócio contra incêndios e incidentes.',
    icon: Building2,
    category: 'business',
    popular: true
  },
  {
    id: 'group-life',
    title: 'Vida em Grupo',
    description: 'Benefício essencial para retenção de talentos e segurança da equipe.',
    icon: Users,
    category: 'business'
  }
];

export const TESTIMONIALS = [
  {
    name: "Ricardo Silva",
    role: "Empresário",
    text: "A SEG3 transformou a gestão de benefícios da minha empresa. O atendimento é ágil e as propostas foram muito competitivas."
  },
  {
    name: "Mariana Costa",
    role: "Cliente Auto",
    text: "Tive um sinistro mês passado e o suporte foi incrível. Resolveram tudo muito rápido, exatamente como prometido."
  }
];