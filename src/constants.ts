import { EventType, Project, Invoice } from './types';

export const EVENT_TYPES: EventType[] = [
  {
    id: 'wedding',
    name: 'Wedding',
    description: 'A beautiful, full-service wedding experience including venue setup and catering.',
    basePrice: 5000,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    gallery: [
      {
        id: 'w1',
        title: 'Grand Ballroom Setup',
        description: 'Features royal ivory drapery, crystal chandeliers, and white floral centerpieces with gold accents.',
        image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'w2',
        title: 'Garden Romance',
        description: 'Outdoor setup with wooden pews, fairy lights, and wild-flower archways for a natural feel.',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'w3',
        title: 'Minimalist Chic',
        description: 'Clean lines, monochrome palette, and sculptural floral arrangements for the modern couple.',
        image: 'https://images.unsplash.com/photo-1522673607200-164883212c2f?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'birthday',
    name: 'Birthday',
    description: 'Fun-filled birthday celebration with theme decorations and entertainment.',
    basePrice: 800,
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800',
    gallery: [
      {
        id: 'b1',
        title: 'Neon Jungle',
        description: 'Dynamic neon lights combined with tropical plants and bold green balloons.',
        image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'b2',
        title: 'Candyland Fantasy',
        description: 'Pastel colors, oversized candy props, and a custom dessert station for all ages.',
        image: 'https://images.unsplash.com/photo-1464347601390-25e2842a37f7?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'b3',
        title: 'Classic Vintage',
        description: 'Sophisticated gold and black theme with elegant table settings and jazz ambiance.',
        image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'corporate',
    name: 'Corporate Event',
    description: 'Professional gathering featuring premium AV equipment and business catering.',
    basePrice: 2500,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
    gallery: [
      {
        id: 'c1',
        title: 'The Tech Summit',
        description: 'Futuristic blue LED lighting, interactive screens, and ergonomic seating for innovation focus.',
        image: 'https://images.unsplash.com/photo-1540575861501-7c0011e3604f?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'c2',
        title: 'Lounge Networking',
        description: 'Shared cocktail tables, mood lighting, and open spaces encouraging collaboration.',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'concert',
    name: 'Music Concert',
    description: 'High-energy live music event coordination with stage and sound management.',
    basePrice: 12000,
    image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=800',
    gallery: [
      {
        id: 'm1',
        title: 'Arena Underground',
        description: 'Gritty industrial feel with heavy spotlight work and powerful sound barriers.',
        image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800'
      },
      {
        id: 'm2',
        title: 'Summer Festival Stage',
        description: 'Vibrant outdoor stage with laser visualizers and large-scale crowd hospitality.',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800'
      }
    ]
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Smith Wedding',
    date: '2024-06-15',
    type: 'Wedding',
    status: 'In Progress',
    budget: 5500,
  },
  {
    id: '2',
    name: 'Tech Corp Gala',
    date: '2024-12-01',
    type: 'Corporate',
    status: 'Upcoming',
    budget: 8000,
  },
  {
    id: '3',
    name: 'Kids Discovery Party',
    date: '2024-05-10',
    type: 'Birthday',
    status: 'Completed',
    budget: 1200,
  }
];

export const MOCK_INVOICES: Invoice[] = [
  {
    id: 'INV-001',
    title: 'Venue Deposit - Smith Wedding',
    amount: 1500,
    status: 'Paid',
    date: '2024-04-01',
  },
  {
    id: 'INV-002',
    title: 'Catering Service - Tech Corp',
    amount: 3200,
    status: 'Unpaid',
    date: '2024-04-10',
  },
  {
    id: 'INV-003',
    title: 'Floral Arrangement',
    amount: 450,
    status: 'Paid',
    date: '2024-04-15',
  }
];

export const CHART_DATA = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
];
