export const site = {
  name: 'Velora Telecommunications',
  shortName: 'Velora',
  url: 'https://veloratelecom.com',
  email: 'joshua.severo@veloratelecom.com',
  phone: '(814) 673-1843',
  phoneHref: 'tel:+18146731843',
  signupUrl: 'https://forms.gle/ozMiZs1hLx3bCDvKA',
  area: 'Franklin, PA · Venango County',
};

export type Plan = {
  name: string;
  speed: string;
  unit: string;
  mbps: number;
  price: number;
  note: string;
  featured?: boolean;
  tag?: string;
};

export const plans: Plan[] = [
  {
    name: 'Essential',
    speed: '100',
    unit: 'Mbps',
    mbps: 100,
    price: 20,
    tag: 'Income-qualified',
    note: 'Streaming, school and video calls for smaller households.',
  },
  {
    name: 'Standard',
    speed: '300',
    unit: 'Mbps',
    mbps: 300,
    price: 35,
    note: 'Plenty for a busy home with several people online.',
  },
  {
    name: 'Gig',
    speed: '1',
    unit: 'Gig',
    mbps: 1000,
    price: 50,
    featured: true,
    tag: 'Most popular',
    note: 'Working from home, gaming and 4K on every screen.',
  },
  {
    name: 'Ultra',
    speed: '2.5',
    unit: 'Gig',
    mbps: 2500,
    price: 70,
    note: 'For creators, big households and serious upload needs.',
  },
];

export const planIncludes = [
  'Same speed up and down',
  'No data caps',
  'No deposits or credit checks',
  'Price that doesn’t jump after year one',
];
