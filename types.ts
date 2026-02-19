
export interface Solution {
  id: string;
  title: string;
  category: 'Manufacturing' | 'Residential' | 'Commercial';
  description: string;
  icon: string;
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  category: string;
}

export interface Brand {
  name: string;
  logo: string;
}

export interface MaintenanceEstimate {
  tier: 'Silver' | 'Gold' | 'Platinum';
  monthlyCost: number;
  features: string[];
}
