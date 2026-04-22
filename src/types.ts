
export interface Project {
  id: string;
  name: string;
  date: string;
  type: string;
  setup?: string;
  status: 'In Progress' | 'Completed' | 'Upcoming';
  budget: number;
}

export interface Invoice {
  id: string;
  title: string;
  amount: number;
  status: 'Paid' | 'Unpaid';
  date: string;
}

export interface EventSetup {
  id: string;
  image: string;
  title: string;
  description: string;
}

export interface EventType {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  image: string;
  gallery: EventSetup[];
}

export interface Stat {
  label: string;
  value: string | number;
  change: string;
  icon: string;
}
