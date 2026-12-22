/* Sample content. The brand name, the three coffees and the delivery terms are
   stand-ins: replace them with the real ones before this page goes live. */
export const brand = 'Tollgate Coffee';

export const roasts = [
  { name: 'Morning', level: 'Medium roast', taste: 'Milk chocolate, hazelnut, brown sugar', brew: 'Good in anything, and with milk' },
  { name: 'Lantern', level: 'Light roast', taste: 'Apricot, honey, black tea', brew: 'Best as filter or pour over' },
  { name: 'Nightcap', level: 'Medium roast, decaf', taste: 'Cocoa, dried fig, malt', brew: 'Good as espresso or in a cafetiere' },
];

/* Sample prices. Set the real ones here; the table, the phone cards and the
   form total all read from this list. */
export const plans = [
  { id: 'one', name: 'Solo', bags: 1, weight: '250 g', cups: 15, price: 16 },
  { id: 'two', name: 'Pair', bags: 2, weight: '500 g', cups: 30, price: 30 },
  { id: 'four', name: 'House', bags: 4, weight: '1 kg', cups: 60, price: 56 },
];

export const grinds = ['Whole bean', 'Espresso', 'Filter', 'Cafetiere'];
export const intervals = [
  { value: '1', label: '1 week', phrase: 'every week' },
  { value: '2', label: '2 weeks', phrase: 'every 2 weeks' },
  { value: '4', label: '4 weeks', phrase: 'every 4 weeks' },
];

export const money = (n: number) => `$${n}`;
export const bagCount = (n: number) => `${n} ${n === 1 ? 'bag' : 'bags'}`;

/* Where the subscription form posts. Empty until there is a backend. */
export const subscribeEndpoint = '';
