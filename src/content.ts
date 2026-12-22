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

/* Placeholders, not real customers. Replace each one with a quote you have
   permission to use, or remove the Testimonials section until you do. */
export const testimonials = [
  { quote: 'A quote about the taste goes here: which roast they keep choosing, and how they brew it.', name: 'Customer name', detail: 'Town, and the plan they are on' },
  { quote: 'A quote about delivery goes here: did the new bag turn up before the old one ran out?', name: 'Customer name', detail: 'Town, and the plan they are on' },
  { quote: 'A quote about changing a plan goes here: skipping a week away, or adding bags for guests.', name: 'Customer name', detail: 'Town, and the plan they are on' },
];

/* The answers on delivery and cancelling state sample terms. Check them
   against your real ones. */
export const faqs = [
  { question: 'Which grind should I pick?', answer: 'Choose whole bean if you have a grinder, because it keeps its flavour longer. Otherwise match the grind to your brewer: espresso, filter or cafetiere.' },
  { question: 'When does my first bag arrive?', answer: 'We roast it after you order, then post it. You get an email the day it leaves, and later bags follow the schedule you chose.' },
  { question: 'Can I skip a delivery or cancel?', answer: 'Yes, either one, whenever you like. There is no minimum number of deliveries.' },
  { question: 'Can I switch roasts?', answer: 'Yes. Change the roast, the grind or the number of bags, and the next delivery follows.' },
  { question: 'How should I store it?', answer: 'Keep the bag sealed, somewhere cool, dry and dark. Leave it out of the fridge, where coffee picks up damp and other smells.' },
];
