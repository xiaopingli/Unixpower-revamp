
import { Solution, Project, Brand } from './types';

export const COLORS = {
  navy: '#002366',
  white: '#FFFFFF',
  silver: '#C0C0C0',
  grey: '#4A5568'
};

export const BRANDS: Brand[] = [
  { name: 'Hikvision', logo: 'https://logo.clearbit.com/hikvision.com' },
  { name: 'Dahua', logo: 'https://logo.clearbit.com/dahuasecurity.com' },
  { name: 'Bosch', logo: 'https://logo.clearbit.com/boschsecurity.com' },
  { name: 'Honeywell', logo: 'https://logo.clearbit.com/honeywell.com' },
  { name: 'Axis', logo: 'https://logo.clearbit.com/axis.com' },
  { name: 'Milestone', logo: 'https://logo.clearbit.com/milestonesys.com' }
];

export const SOLUTIONS: Solution[] = [
  {
    id: 's1',
    title: 'Smart Factory Surveillance',
    category: 'Manufacturing',
    description: 'AI-driven thermal monitoring and production line surveillance for Penang Free Industrial Zone facilities.',
    icon: 'fa-industry',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    title: 'High-Rise Access Control',
    category: 'Residential',
    description: 'Advanced facial recognition and vehicle barrier systems for luxury condos in Gurney Drive.',
    icon: 'fa-building',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's3',
    title: 'Retail Loss Prevention',
    category: 'Commercial',
    description: 'Integrated cloud-based VMS for shopping malls and mixed-use commercial developments.',
    icon: 'fa-shopping-cart',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800'
  }
];

export const PROJECTS: Project[] = [
  { id: 'p1', title: 'Semiconductor Plant B', location: 'Bayan Lepas', imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800', category: 'Industrial' },
  { id: 'p2', title: 'The Gurney Shore', location: 'Gurney Drive', imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800', category: 'Residential' },
  { id: 'p3', title: 'Heritage Office Complex', location: 'George Town', imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800', category: 'Commercial' },
  { id: 'p4', title: 'Data Center Alpha', location: 'Batu Kawan', imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800', category: 'Industrial' },
  { id: 'p5', title: 'Straits Quay Security Hub', location: 'Tanjung Tokong', imageUrl: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80&w=800', category: 'Commercial' },
  { id: 'p6', title: 'Automotive Parts Facility', location: 'Prai Industrial Estate', imageUrl: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&q=80&w=800', category: 'Industrial' }
];
