// Broadband Facts label data. Typical speeds and latency are placeholders:
// replace them with measured results before launch (and update public/broadband-labels.csv to match).
export const FRN = '0039451992';

export type Label = { id: string; name: string; price: number; down: string; up: string; lat: string; business?: boolean };

export const labels: Label[] = [
  { id: 'RES100', name: 'Essentials 100 (income-qualified)', price: 20, down: '100', up: '100', lat: '8' },
  { id: 'RES300', name: 'Fiber 300', price: 35, down: '300', up: '300', lat: '8' },
  { id: 'RES1G', name: 'Fiber 1 Gig', price: 50, down: '940', up: '940', lat: '8' },
  { id: 'RES2500', name: 'Fiber 2.5 Gig', price: 70, down: '2350', up: '2350', lat: '8' },
  { id: 'BUS500', name: 'Business 500', price: 80, down: '500', up: '500', lat: '8', business: true },
  { id: 'BUS1G', name: 'Business 1 Gig', price: 120, down: '940', up: '940', lat: '8', business: true },
  { id: 'BUS2500', name: 'Business 2.5 Gig', price: 180, down: '2350', up: '2350', lat: '8', business: true },
];

export const upi = (id: string) => `F${FRN}${id}`;
