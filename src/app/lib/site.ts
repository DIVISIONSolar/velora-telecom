export const site = {
  name: 'Velora Telecommunications',
  shortName: 'Velora',
  url: 'https://veloratelecom.com',
  email: 'joshua.severo@veloratelecom.com',
  phone: '(814) 673-1843',
  phoneHref: 'tel:+18146731843',
  area: 'Franklin, PA · Venango County',
};

export type Plan = {
  name: string;
  speed: string;
  unit: string;
  mbps?: number;
  price?: number;
  note: string;
  featured?: boolean;
  tag?: string;
  extra?: string;
  custom?: boolean;
  labelId?: string;
};

export const plans: Plan[] = [
  {
    name: 'Essentials',
    labelId: 'RES100',
    speed: '100',
    unit: 'Mbps',
    mbps: 100,
    price: 20,
    tag: 'Income-qualified',
    note: 'Streaming, school and video calls for smaller households.',
  },
  {
    name: 'Fiber 300',
    labelId: 'RES300',
    speed: '300',
    unit: 'Mbps',
    mbps: 300,
    price: 35,
    note: 'Plenty for a busy home with several people online.',
  },
  {
    name: 'Fiber 1 Gig',
    labelId: 'RES1G',
    speed: '1',
    unit: 'Gig',
    mbps: 1000,
    price: 50,
    featured: true,
    tag: 'Most popular',
    note: 'Working from home, gaming and 4K on every screen.',
  },
  {
    name: 'Fiber 2.5 Gig',
    labelId: 'RES2500',
    speed: '2.5',
    unit: 'Gig',
    mbps: 2500,
    price: 70,
    extra: 'Includes a public IPv4 address',
    note: 'For creators, home labs and serious upload needs.',
  },
];

export const businessPlans: Plan[] = [
  {
    name: 'Business 500',
    labelId: 'BUS500',
    speed: '500',
    unit: 'Mbps',
    mbps: 500,
    price: 80,
    extra: 'Includes 1 static IP',
    note: 'Offices, shops and restaurants with card readers, cameras and guest WiFi.',
  },
  {
    name: 'Business 1 Gig',
    labelId: 'BUS1G',
    speed: '1',
    unit: 'Gig',
    mbps: 1000,
    price: 120,
    featured: true,
    tag: 'Most popular',
    extra: 'Includes 1 static IP',
    note: 'Busy teams, cloud apps, VoIP phones and video calls all day.',
  },
  {
    name: 'Business 2.5 Gig',
    labelId: 'BUS2500',
    speed: '2.5',
    unit: 'Gig',
    mbps: 2500,
    price: 180,
    extra: 'Includes 1 static IP',
    note: 'Heavy uploads, backups, servers and multi-site connections.',
  },
  {
    name: 'Dedicated',
    speed: 'DIA',
    unit: '',
    custom: true,
    tag: 'SLA',
    extra: 'Guaranteed bandwidth',
    note: 'Dedicated internet with guaranteed bandwidth and an SLA, built around your business.',
  },
];

export const planIncludes = [
  'Same speed up and down',
  'Unlimited data',
  'No deposits or credit checks',
  'Price lock, no promo hikes',
];

export const included: { title: string; body: string }[] = [
  { title: 'Unlimited data', body: 'No caps and no overage fees.' },
  { title: 'Symmetrical speeds', body: 'Upload as fast as download.' },
  { title: 'DDoS protection', body: 'In-house Layer 4 and Layer 7 filtering on our network, backed by upstream protection from our carrier.' },
  { title: 'Native IPv6', body: 'Full native IPv6 on every plan.' },
  { title: '24/7 network monitoring', body: 'We often spot and fix issues before you notice.' },
  { title: 'Locally owned and operated', body: 'Local technicians, and real people on support, not bots.' },
  { title: 'Price lock', body: 'Your price doesn’t jump after a promo period.' },
  { title: 'No deposits', body: 'No deposits and no credit checks.' },
];

export const addons: { name: string; price: string; body: string }[] = [
  { name: 'Static IP', price: '$10/mo', body: 'A public IPv4 address on any plan, for hosting, game servers or remote access.' },
  { name: 'Business IP blocks', price: 'from $30/mo', body: '/29 (5 usable) $30/mo · /28 (13 usable) $55/mo.' },
  { name: 'Managed WiFi', price: '$10/mo', body: 'We set up and look after your WiFi at home. Custom pricing for businesses.' },
  { name: 'Hometown Heroes', price: '$10 off', body: 'For police, firefighters (including volunteers), EMS and healthcare workers.' },
];
