import { colors } from '../theme/tokens';
import type {
  AppNotification,
  CommunityPost,
  Review,
  Conversation,
  EventItem,
  Fundraiser,
  Listing,
  MatchProfile,
  Moment,
  Person,
  Product,
  Trip,
} from './types';

// ---------------------------------------------------------------------------
// People
// ---------------------------------------------------------------------------

export const people: Record<string, Person> = {
  sarah: {
    id: 'sarah', name: 'Sarah M.', initial: 'S', color: colors.teal, verified: true,
    city: 'Paris', rating: 4.9, memberSince: '2024', tagline: 'Happy to help newcomers settle in.',
  },
  karim: {
    id: 'karim', name: 'Karim & friends', initial: 'K', color: colors.coral, verified: true,
    city: 'Berlin', rating: 4.8, memberSince: '2023', tagline: 'Organizer · 6 events hosted',
  },
  yassine: {
    id: 'yassine', name: 'Yassine B.', initial: 'Y', color: colors.amber, verified: true,
    city: 'Paris', rating: 5.0, memberSince: '2024', deliveries: 23, tagline: 'Flies Paris–Tunis monthly',
  },
  leila: {
    id: 'leila', name: 'Leïla T.', initial: 'L', color: colors.blue, verified: false,
    city: 'Lyon', rating: 4.7, memberSince: '2025', tagline: 'Olive oil straight from Sfax',
  },
  amine: {
    id: 'amine', name: 'Amine Ben Salah', initial: 'A', color: colors.navy, verified: true,
    city: 'Paris', rating: 4.9, memberSince: '2024',
    tagline: 'Offering shared housing & occasional Paris–Tunis parcel trips.',
  },
  nour: {
    id: 'nour', name: 'Nour H.', initial: 'N', color: colors.pink, verified: true,
    city: 'Milan', rating: 4.8, memberSince: '2024', tagline: 'Design student, knows Milan by heart',
  },
  mehdi: {
    id: 'mehdi', name: 'Mehdi K.', initial: 'M', color: colors.tealDeep, verified: false,
    city: 'Brussels', rating: 4.5, memberSince: '2025',
  },
  rim: {
    id: 'rim', name: 'Rim S.', initial: 'R', color: colors.coralDeep, verified: true,
    city: 'Montreal', rating: 4.9, memberSince: '2023', tagline: 'Career mentor · HR at a tech firm',
  },
  fatma: {
    id: 'fatma', name: 'Fatma Z.', initial: 'F', color: colors.green, verified: true,
    city: 'Hamburg', rating: 5.0, memberSince: '2023', tagline: 'Home cooking, made with love',
  },
  slim: {
    id: 'slim', name: 'Slim G.', initial: 'S', color: colors.blue, verified: false,
    city: 'Berlin', rating: 4.4, memberSince: '2025',
  },
  aya: {
    id: 'aya', name: 'Aya M.', initial: 'A', color: colors.amber, verified: true,
    city: 'Tunis', rating: 4.8, memberSince: '2024', tagline: 'Ceramics from Nabeul, shipped with care',
  },
  amira: {
    id: 'amira', name: 'Amira S.', initial: 'A', color: colors.tealDeep, verified: true,
    city: 'Milan', rating: 4.9, memberSince: '2024', tagline: 'Keeps the Milan group informed',
  },
  anonymous: {
    id: 'anon', name: 'Anonymous member', initial: '·', color: colors.faint, verified: false,
    city: '—', memberSince: '—',
  },
};

// ---------------------------------------------------------------------------
// Listings (offers & requests across all service areas)
// ---------------------------------------------------------------------------

export const listings: Listing[] = [
  {
    id: 'l1', kind: 'offer', category: 'housing',
    title: 'Bright room in a 2-bed colocation near Bastille',
    description:
      'Sunny furnished room in a friendly shared flat, 5 minutes from Bastille metro. One flatmate (Tunisian, works in design). Fibre wifi, dishwasher, washing machine. Available from March 1st — looking for a tidy, easy-going person.',
    price: '€480', priceNote: '/ month · all bills included',
    location: 'Paris 11e — Bastille', city: 'Paris', distanceKm: 2.4, timeAgo: '2h',
    user: people.sarah, illustration: 'archDoor', tint: colors.tealSoft,
    amenities: ['Fibre wifi', 'Furnished', 'Private bath', 'Washing machine'],
  },
  {
    id: 'l2', kind: 'offer', category: 'housing',
    title: 'Studio to share, 10 min from Milano Centrale',
    description:
      'Cozy studio near the station, ideal for a student or intern. Flexible 3–6 month stay, deposit one month. Quiet building with a small courtyard.',
    price: '€390', priceNote: '/ month',
    location: 'Milan — Centrale', city: 'Milan', distanceKm: 1.1, timeAgo: '5h',
    user: people.nour, illustration: 'archWindow', tint: colors.coralSoft,
    amenities: ['Furnished', 'Courtyard', 'Near station'],
  },
  {
    id: 'l3', kind: 'request', category: 'housing',
    title: 'Looking for short-term housing in Milan',
    description:
      'Arriving mid-April for a 3-month internship at a design studio. Looking for a room or studio up to €500/month, ideally near a metro line. Non-smoker, references available.',
    price: '≤ €500', priceNote: '/ month budget',
    location: 'Milan — any metro line', city: 'Milan', timeAgo: '1d',
    user: people.mehdi, illustration: 'archWindow', tint: colors.blueSoft,
    urgency: 'From mid-April',
  },
  {
    id: 'l4', kind: 'request', category: 'delivery',
    title: 'Need a small package delivered from Paris to Tunis',
    description:
      'A small box of gifts for my parents in La Marsa. Under 3 kg, nothing fragile. Flexible on dates — any traveler mid-March works. Happy to meet at a metro station.',
    price: '€20', priceNote: 'negotiable',
    location: 'Paris → Tunis', city: 'Paris', timeAgo: '3h',
    user: people.leila, illustration: 'parcel', tint: colors.amberSoft,
    route: { from: 'Paris', to: 'Tunis', date: 'Mid-March' }, urgency: 'This month',
  },
  {
    id: 'l5', kind: 'offer', category: 'transport',
    title: 'Paris → Tunis · space for a small package',
    description:
      'Flying CDG → Tunis-Carthage on Tue 18 March. I can carry documents, medicine, small gifts and clothes — up to 5 kg. I do this trip monthly and always hand over in person.',
    free: true, priceNote: 'up to 5 kg',
    location: 'Paris CDG → Tunis TUN', city: 'Paris', timeAgo: '6h',
    user: people.yassine, illustration: 'sunSea', tint: colors.tealSoft,
    route: { from: 'Paris', to: 'Tunis', date: 'Tue 18 March' },
  },
  {
    id: 'l6', kind: 'offer', category: 'jobs',
    title: 'Part-time barista shift — Tunisian café in the Marais',
    description:
      'Our café is looking for a friendly part-time barista, 15–20h/week. French or English fine, we train you on the machine. Great for students.',
    price: '€13', priceNote: '/ hour',
    location: 'Paris 4e — Le Marais', city: 'Paris', distanceKm: 3.2, timeAgo: '1d',
    user: people.amine, illustration: 'briefcase', tint: colors.greenSoft,
  },
  {
    id: 'l7', kind: 'offer', category: 'advice',
    title: 'CV & interview coaching for newcomers to Canada',
    description:
      'I work in HR in Montreal and help new arrivals adapt their CV to the local market. 45-minute video call, honest feedback, no charge — pay it forward someday.',
    free: true,
    location: 'Montreal — remote OK', city: 'Montreal', timeAgo: '2d',
    user: people.rim, illustration: 'hands', tint: colors.blueSoft,
  },
  {
    id: 'l8', kind: 'offer', category: 'products',
    title: 'Homemade couscous & brik — Friday batch in Hamburg',
    description:
      'Every Friday I cook a small batch of couscous and brik like back home. Pick up in Altona or delivery nearby. Order before Thursday evening.',
    price: '€9', priceNote: '/ portion',
    location: 'Hamburg — Altona', city: 'Hamburg', distanceKm: 4.8, timeAgo: '4h',
    user: people.fatma, illustration: 'couscous', tint: colors.amberSoft,
  },
  {
    id: 'l9', kind: 'request', category: 'health',
    title: 'Looking for a French-speaking dentist in Berlin',
    description:
      'New to Berlin and my German is still basic. Does anyone know a good dentist who speaks French or Arabic, ideally around Neukölln? Public insurance.',
    location: 'Berlin — Neukölln', city: 'Berlin', timeAgo: '8h',
    user: people.slim, illustration: 'stethoscope', tint: colors.pinkSoft,
  },
  {
    id: 'l10', kind: 'offer', category: 'housing',
    title: 'Room in a calm colocation — Brussels, Ixelles',
    description:
      'Large room in a 3-bed flat shared with two working professionals. Close to ULB, tram at the door. Available now.',
    price: '€520', priceNote: '/ month · charges included',
    location: 'Brussels — Ixelles', city: 'Brussels', distanceKm: 5.6, timeAgo: '1d',
    user: people.anonymous, anonymous: true, anonymousContact: 'WhatsApp',
    illustration: 'archDoor', tint: colors.sand,
  },
  {
    id: 'l11', kind: 'request', category: 'jobs',
    title: 'Freelance developer available for small projects',
    description:
      'Full-stack developer (React, Node) recently arrived in Berlin, looking for freelance missions or a part-time role while I settle in. Portfolio on request.',
    location: 'Berlin — remote OK', city: 'Berlin', timeAgo: '2d',
    user: people.slim, illustration: 'briefcase', tint: colors.tealSoft,
  },
  {
    id: 'l12', kind: 'offer', category: 'products',
    title: 'Real Sfax olive oil — 5L tins, cold pressed',
    description:
      'Brought back real Sfax olive oil this weekend — first cold press from my uncle’s farm. 5L tins, limited quantity. Pick up in Lyon 3e.',
    price: '€48', priceNote: '/ 5L tin',
    location: 'Lyon 3e', city: 'Lyon', distanceKm: 1.9, timeAgo: '2h',
    user: people.leila, illustration: 'oliveBranch', tint: colors.greenSoft,
  },
];

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export const events: EventItem[] = [
  {
    id: 'e1', title: 'Tunisian community picnic — Tempelhof',
    day: '16', month: 'MAR', weekday: 'Sunday', time: '12:00 – 17:00',
    venue: 'Tempelhofer Feld', city: 'Berlin · main lawn', category: 'Community',
    organizer: people.karim, organizerNote: 'Organizer · 6 events hosted', going: 48, free: true,
    about:
      'Bring something to share! Couscous, brik, mint tea — games for kids, darbouka circle at sunset. Free entry.',
    illustration: 'picnic', tint: colors.amberSoft,
  },
  {
    id: 'e2', title: 'Malouf & mezoued night — live concert',
    day: '22', month: 'MAR', weekday: 'Saturday', time: '20:30 – 23:30',
    venue: 'Le Petit Bain', city: 'Paris', category: 'Music',
    organizer: people.amine, organizerNote: 'Organizer · 3 events hosted', going: 112, free: false, price: '€15',
    about:
      'An evening of malouf and mezoued with musicians from Tunis, on a floating venue on the Seine. Doors at 20:00. A little corner of home, one night only.',
    illustration: 'nightSky', tint: colors.navy, dark: true,
  },
  {
    id: 'e3', title: 'Couscous workshop for beginners',
    day: '29', month: 'MAR', weekday: 'Saturday', time: '15:00 – 18:00',
    venue: 'Café Communautaire, Mile End', city: 'Montreal', category: 'Food',
    organizer: people.rim, organizerNote: 'Organizer · first event', going: 16, free: false, price: 'CA$10',
    about:
      'Learn to roll and steam couscous the traditional way, from scratch. Ingredients included, aprons provided, everyone eats together at the end.',
    illustration: 'couscous', tint: colors.coralSoft,
  },
  {
    id: 'e4', title: 'Eid morning gathering & pastries',
    day: '05', month: 'APR', weekday: 'Sunday', time: '09:30 – 12:00',
    venue: 'Parc de la Tête d’Or', city: 'Lyon', category: 'Community',
    organizer: people.leila, organizerNote: 'Organizer · 2 events hosted', going: 64, free: true,
    about:
      'Celebrate Eid morning together — kaak warka, makroudh and coffee in the park. Families and kids very welcome.',
    illustration: 'bunting', tint: colors.tealSoft,
  },
];

// ---------------------------------------------------------------------------
// Fundraisers
// ---------------------------------------------------------------------------

export const fundraisers: Fundraiser[] = [
  {
    id: 'f1', title: 'Support a Tunisian family affected by flooding',
    official: true, organizer: 'Tounsya Solidarity', organizerVerified: true,
    collected: 3620, target: 5000, currency: '€', contributors: 84, daysLeft: 12,
    story:
      'Heavy rains destroyed the family home near Nabeul. Funds go to rebuilding materials and school supplies for the three children. Every dinar counts.',
    city: 'Nabeul, Tunisia',
    supporters: [
      { name: 'Amine B.', amount: 50, timeAgo: '1h' },
      { name: 'Anonymous', amount: 20, timeAgo: '3h' },
      { name: 'Nour H.', amount: 100, timeAgo: '5h' },
      { name: 'Karim T.', amount: 30, timeAgo: '1d' },
    ],
    externalUrl: 'https://example.org/donate/f1', tint: colors.coralSoft,
  },
  {
    id: 'f2', title: 'Medical treatment for little Yosr',
    official: true, organizer: 'Tounsya Solidarity', organizerVerified: true,
    collected: 15200, target: 20000, currency: '€', contributors: 402, daysLeft: 8,
    story:
      'Yosr, 6, needs a heart operation that cannot be performed in Tunisia. The community has already covered most of the travel — this fundraiser completes the surgery costs at the hospital in Lyon. Medical documents verified by our team.',
    city: 'Tunis → Lyon',
    supporters: [
      { name: 'Fatma Z.', amount: 200, timeAgo: '30m' },
      { name: 'Anonymous', amount: 75, timeAgo: '2h' },
      { name: 'Slim G.', amount: 25, timeAgo: '4h' },
    ],
    externalUrl: 'https://example.org/donate/f2', tint: colors.pinkSoft,
  },
  {
    id: 'f3', title: 'Books for a village school library in Kef',
    official: false, organizer: 'Rim S.', organizerVerified: true,
    collected: 1240, target: 3000, currency: '€', contributors: 58, daysLeft: 21,
    story:
      'We are furnishing a small library for the primary school in my grandmother’s village near Kef — shelves, 400 books in Arabic and French, and a reading corner. I will travel in May to set it up myself and share photos with every supporter.',
    city: 'Kef, Tunisia',
    supporters: [
      { name: 'Leïla T.', amount: 15, timeAgo: '6h' },
      { name: 'Mehdi K.', amount: 40, timeAgo: '1d' },
    ],
    externalUrl: 'https://example.org/donate/f3', tint: colors.amberSoft,
  },
];

// ---------------------------------------------------------------------------
// Trips (travelers & transport)
// ---------------------------------------------------------------------------

export const trips: Trip[] = [
  {
    id: 't1', kind: 'offer',
    from: 'Paris', fromAirport: 'CDG', fromTime: 'Tue 18 Mar, 09:40',
    to: 'Tunis', toAirport: 'TUN', toTime: 'Tue 18 Mar, 12:15',
    date: 'Tue 18 March', traveler: people.yassine, capacity: 'up to 5 kg', free: true,
    items: ['Documents', 'Medicine', 'Small gifts', 'Clothes'],
    note: 'I do this trip monthly and always hand over in person, photo confirmation on delivery.',
  },
  {
    id: 't2', kind: 'offer',
    from: 'Lyon', fromAirport: 'LYS', fromTime: 'Fri 21 Mar, 14:20',
    to: 'Tunis', toAirport: 'TUN', toTime: 'Fri 21 Mar, 16:40',
    date: 'Fri 21 March', traveler: people.leila, capacity: 'up to 8 kg', free: false, price: '€5 / kg',
    items: ['Documents', 'Clothes', 'Food (sealed)'],
  },
  {
    id: 't3', kind: 'request',
    from: 'Milan', fromAirport: 'MXP', fromTime: 'Flexible',
    to: 'Sousse', toAirport: 'via TUN/MIR', toTime: 'Before 30 Mar',
    date: 'Before 30 March', traveler: people.nour, capacity: '2 kg needed', free: false, price: 'Offering €25',
    items: ['Medicine for my grandmother'],
    note: 'Sealed pharmacy package with prescription copy. Urgent but flexible on exact date.',
  },
  {
    id: 't4', kind: 'offer',
    from: 'Montreal', fromAirport: 'YUL', fromTime: 'Sun 6 Apr, 22:10',
    to: 'Tunis', toAirport: 'TUN', toTime: 'Mon 7 Apr, 12:30',
    date: 'Sun 6 April', traveler: people.rim, capacity: 'up to 10 kg', free: false, price: 'CA$8 / kg',
    items: ['Documents', 'Small gifts', 'Electronics (small)'],
  },
];

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export const products: Product[] = [
  {
    id: 'p1', name: 'Sfax olive oil — first cold press, 5L', price: '€48',
    seller: people.leila, city: 'Lyon', rating: 4.9, reviews: 27,
    description:
      'First cold press from a family farm outside Sfax, harvested in November. Peppery finish, unfiltered. 5L food-grade tin.',
    illustration: 'oliveBranch', tint: colors.greenSoft,
  },
  {
    id: 'p2', name: 'Handmade Nabeul ceramic bowl set (4)', price: '€36',
    seller: people.aya, city: 'Tunis · ships EU', rating: 4.8, reviews: 41,
    description:
      'Set of four hand-painted bowls from a Nabeul workshop. Traditional fish and jasmine motifs, food-safe glaze. Carefully packed.',
    illustration: 'ceramics', tint: colors.blueSoft,
  },
  {
    id: 'p3', name: 'Homemade couscous & brik — Friday batch', price: '€9',
    seller: people.fatma, city: 'Hamburg', rating: 5.0, reviews: 63,
    description:
      'Weekly Friday batch — couscous with vegetables and slow-cooked lamb, crispy brik à l’œuf. Order before Thursday 18:00.',
    illustration: 'couscous', tint: colors.amberSoft,
  },
  {
    id: 'p4', name: 'Mint tea set with engraved teapot', price: '€54',
    seller: people.aya, city: 'Tunis · ships EU', rating: 4.7, reviews: 18,
    description:
      'Hand-engraved brass teapot with six painted glasses. The classic corner-café tea experience, at home.',
    illustration: 'teapot', tint: colors.coralSoft,
  },
  {
    id: 'p5', name: 'Jasmine machmoum & orange-blossom water', price: '€14',
    seller: people.leila, city: 'Lyon', rating: 4.6, reviews: 12,
    description:
      'Small-batch orange blossom water from Nabeul and a dried jasmine machmoum. Smells like summer in Sidi Bou Saïd.',
    illustration: 'jasmine', tint: colors.tealSoft,
  },
  {
    id: 'p6', name: 'Fouta beach towels — hand-loomed (2)', price: '€28',
    seller: people.aya, city: 'Tunis · ships EU', rating: 4.9, reviews: 33,
    description:
      'Two hand-loomed cotton foutas from Ksar Hellal, in sand and teal stripes. Light, quick-dry, generous size.',
    illustration: 'archWindow', tint: colors.sand,
  },
];

// ---------------------------------------------------------------------------
// Matching profiles
// ---------------------------------------------------------------------------

export const matchProfiles: MatchProfile[] = [
  {
    id: 'm1', name: 'Yosra', age: 27, city: 'Paris', origin: 'Tunis → Paris',
    interests: ['Design', 'Coffee', 'Mezoued'], verified: true, initial: 'Y',
    bio: 'Graphic designer by day, couscous critic by night. Looking for someone to explore Paris’ hidden cafés with.',
    gradient: ['#F2436B', '#F2A93B'],
  },
  {
    id: 'm2', name: 'Skander', age: 30, city: 'Paris', origin: 'Sfax → Paris',
    interests: ['Running', 'Cinema', 'Cooking'], verified: true, initial: 'S',
    bio: 'Engineer who runs along the Seine and cooks a mean ojja. Honest, curious, terrible at karaoke.',
    gradient: ['#215F88', '#1FA6AE'],
  },
  {
    id: 'm3', name: 'Ines', age: 25, city: 'Saint-Denis', origin: 'Bizerte → Paris',
    interests: ['Photography', 'Sea', 'Books'], verified: false, initial: 'I',
    bio: 'Medical student who misses the sea. Will trade book recommendations for good pastries.',
    gradient: ['#EF5B4C', '#F2436B'],
  },
  {
    id: 'm4', name: 'Wassim', age: 29, city: 'Boulogne', origin: 'Sousse → Paris',
    interests: ['Football', 'Travel', 'Music'], verified: true, initial: 'W',
    bio: 'Product manager, weekend footballer. Fluent in French, Arabic and dad jokes.',
    gradient: ['#1FA6AE', '#2EAD67'],
  },
];

// ---------------------------------------------------------------------------
// Conversations
// ---------------------------------------------------------------------------

export const conversations: Conversation[] = [
  {
    id: 'amine', person: people.amine, lastMessage: 'Perfect, see you soon ✈️',
    time: '15:10', unread: 0, online: true,
    context: {
      label: 'Traveler · Airport pickup', title: 'Arrival at Paris CDG',
      subtitle: '16:40 · Terminal 2E', tint: colors.tealSoft, illustration: 'archDoor',
    },
    messages: [
      { id: 'am1', fromMe: false, text: 'Ahla! I land at 16:40. Can you meet me at arrivals?', time: '15:02' },
      { id: 'am2', fromMe: true, text: 'Yes — I’ll be at Terminal 2E.', time: '15:08' },
      { id: 'am3', fromMe: false, text: 'Perfect, see you soon ✈️', time: '15:10' },
    ],
  },
  {
    id: 'c1', person: people.sarah, lastMessage: 'Tuesday works. Chokran, see you then!',
    time: '14:32', unread: 0, online: true,
    context: {
      label: 'Housing · Offer', title: 'Bright room near Bastille',
      subtitle: '€480/mo · available 1 March', tint: colors.tealSoft, illustration: 'archDoor',
    },
    messages: [
      { id: 'w1', fromMe: false, text: 'Ahla Amine! Yes the room is still free — are you already in Paris?', time: '11:02' },
      { id: 'w2', fromMe: true, text: 'I arrive on the 25th. Could I visit the week after?', time: '11:20' },
      { id: 'w3', fromMe: false, text: 'Parfait. Tuesday 6pm? I’ll send the address — it’s 5 min from Bastille métro.', time: '13:47' },
      { id: 'w4', fromMe: true, text: 'Tuesday works. Chokran, see you then!', time: '14:32' },
    ],
  },
  {
    id: 'c2', person: people.yassine, lastMessage: 'Perfect, bring it sealed and I’ll weigh it at CDG.',
    time: 'Yesterday', unread: 2, online: false,
    context: {
      label: 'Transport · Traveler', title: 'Paris → Tunis · 18 March',
      subtitle: 'Free · up to 5 kg', tint: colors.amberSoft, illustration: 'sunSea',
    },
    messages: [
      { id: 'x1', fromMe: true, text: 'Salut! Is there still space for a 2 kg box of gifts?', time: 'Tue 09:15' },
      { id: 'x2', fromMe: false, text: 'Yes, 2 kg is fine. Nothing liquid or fragile please.', time: 'Tue 10:02' },
      { id: 'x3', fromMe: false, text: 'Perfect, bring it sealed and I’ll weigh it at CDG.', time: 'Tue 10:04' },
    ],
  },
  {
    id: 'c3', person: people.karim, lastMessage: 'Great, we’ll add you to the list. Bring a dish if you can!',
    time: 'Mon', unread: 0, online: false,
    context: {
      label: 'Event', title: 'Community picnic — Tempelhof',
      subtitle: 'Sun 16 March · Free entry', tint: colors.coralSoft, illustration: 'picnic',
    },
    messages: [
      { id: 'y1', fromMe: true, text: 'Hi! First time in Berlin — can I still join the picnic?', time: 'Mon 15:40' },
      { id: 'y2', fromMe: false, text: 'Of course, everyone is welcome!', time: 'Mon 16:12' },
      { id: 'y3', fromMe: false, text: 'Great, we’ll add you to the list. Bring a dish if you can!', time: 'Mon 16:13' },
    ],
  },
  {
    id: 'c4', person: people.rim, lastMessage: 'Send me your CV before the call so I can prepare.',
    time: 'Sun', unread: 1, online: true,
    context: {
      label: 'Advice · Offer', title: 'CV & interview coaching',
      subtitle: 'Free · 45 min video call', tint: colors.blueSoft, illustration: 'hands',
    },
    messages: [
      { id: 'z1', fromMe: true, text: 'Bonjour Rim, I saw your coaching offer — I just moved to Montreal.', time: 'Sun 18:03' },
      { id: 'z2', fromMe: false, text: 'Welcome! Happy to help. Are you free Thursday evening?', time: 'Sun 19:30' },
      { id: 'z3', fromMe: false, text: 'Send me your CV before the call so I can prepare.', time: 'Sun 19:31' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Moments
// ---------------------------------------------------------------------------

export const moments: Moment[] = [
  {
    id: 'mo1', person: people.leila, timeAgo: '2h',
    text: 'Brought back real Sfax olive oil this weekend — the flat smells like home. First tin already spoken for!',
    illustration: 'oliveBranch', tint: colors.cream, likes: 34,
  },
  {
    id: 'mo2', person: people.karim, timeAgo: '6h',
    text: 'Sunset football at Tempelhof after the picnic planning meeting. Berlin, you’re alright.',
    illustration: 'sunSea', tint: colors.tealSoft, likes: 51,
  },
  {
    id: 'mo3', person: people.fatma, timeAgo: '1d',
    text: 'Friday couscous batch sold out in 40 minutes. Doubling the pots next week, promise!',
    illustration: 'couscous', tint: colors.amberSoft, likes: 78,
  },
];

// ---------------------------------------------------------------------------
// Community posts (Moments · Questions · Information · Recommendations)
// ---------------------------------------------------------------------------

export const communitySeed: CommunityPost[] = [
  {
    id: 'cp1', type: 'moment', person: people.leila, location: 'Lyon, France', timeAgo: '2h',
    text: 'Brought back real Tunisian olive oil this weekend. It feels like a little piece of home.',
    illustration: 'oliveBranch', tint: colors.cream, mediaLabel: 'Photo', likes: 34,
    comments: [
      {
        id: 'cp1c1', person: people.fatma, timeAgo: '1h', likes: 6,
        text: 'Nothing beats the real thing! Which region is it from?',
        replies: [
          {
            id: 'cp1c1r1', person: people.leila, timeAgo: '55m', likes: 3,
            text: 'Straight from Sfax — my uncle presses it himself every November.', replies: [],
          },
        ],
      },
      {
        id: 'cp1c2', person: people.karim, timeAgo: '40m', likes: 2,
        text: 'You just made the whole feed hungry. Enjoy it!', replies: [],
      },
    ],
  },
  {
    id: 'cp2', type: 'question', person: people.mehdi, location: 'Paris, France', timeAgo: '5h',
    text: 'Does anyone know a trusted lawyer who can help with a French work permit renewal?',
    likes: 12,
    bestAnswerId: 'cp2a1',
    comments: [
      {
        id: 'cp2a1', person: people.sarah, timeAgo: '4h', likes: 18,
        text: 'Maître Bouazizi near République helped me renew mine last spring — spoke Arabic and French, very clear about the fees, and the whole file took three weeks. I can share her contact in private.',
        replies: [
          {
            id: 'cp2a1r1', person: people.mehdi, timeAgo: '3h', likes: 4,
            text: 'That would be amazing, thank you Sarah — sending you a message now.', replies: [],
          },
        ],
      },
      {
        id: 'cp2a2', person: people.rim, timeAgo: '2h', likes: 7,
        text: 'Also check the consulate’s list of recommended lawyers — they update it every year and it saved a friend of mine from a bad experience.',
        replies: [],
      },
    ],
  },
  {
    id: 'cp3', type: 'info', person: people.amira, location: 'Milan, Italy', timeAgo: '8h',
    text: 'The Tunisian consulate will provide a mobile administrative service in Milan this Saturday. Passports, registrations and procurations — Piazza Duomo side entrance, 9:00 to 16:00. Bring your ID and one photo.',
    likes: 58,
    comments: [
      {
        id: 'cp3c1', person: people.nour, timeAgo: '6h', likes: 9,
        text: 'Perfect timing, my passport expires next month. Grazie Amira!', replies: [],
      },
    ],
  },
  {
    id: 'cp4', type: 'recommendation', person: people.yassine, location: 'Berlin, Germany', timeAgo: '1d',
    text: 'I recommend this Tunisian bakery near Neukölln. Their mlawi tastes just like home — and the owner slips you an extra harissa pot if you greet him in Tunisian.',
    illustration: 'couscous', tint: colors.amberSoft, mediaLabel: 'Photo', likes: 41,
    comments: [
      {
        id: 'cp4c1', person: people.slim, timeAgo: '20h', likes: 5,
        text: 'Went there after your last post — the brik on Fridays is also excellent.', replies: [],
      },
      {
        id: 'cp4c2', person: people.karim, timeAgo: '18h', likes: 3,
        text: 'Adding it to the picnic supply list for Sunday!', replies: [],
      },
    ],
  },
  {
    id: 'cpMine', type: 'question', person: people.amine, location: 'Paris, France', timeAgo: '4h',
    text: 'Does anyone know a trusted lawyer who can help with a French work permit renewal?',
    likes: 12,
    mine: true,
    bestAnswerId: 'cpMineA1',
    comments: [
      {
        id: 'cpMineA1', person: people.sarah, timeAgo: '3h', likes: 9,
        text: 'Maître Ben Romdhane near République helped me twice with permit renewals — serious and fair prices.',
        replies: [],
      },
      {
        id: 'cpMineA2', person: people.rim, timeAgo: '2h', likes: 4,
        text: 'The prefecture also runs free legal help desks on Thursdays.', replies: [],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Cities & categories metadata
// ---------------------------------------------------------------------------

export interface City {
  name: string;
  country: string;
}

/** Ordered as in the approved Choose-a-city frame, then the wider list. */
export const cities: City[] = [
  { name: 'Lyon', country: 'France' },
  { name: 'Marseille', country: 'France' },
  { name: 'Milan', country: 'Italy' },
  { name: 'Rome', country: 'Italy' },
  { name: 'Paris', country: 'France' },
  { name: 'Berlin', country: 'Germany' },
  { name: 'Hamburg', country: 'Germany' },
  { name: 'Brussels', country: 'Belgium' },
  { name: 'Montreal', country: 'Canada' },
  { name: 'Tunis', country: 'Tunisia' },
];

export const categoryMeta: { id: string; label: string; labelFr: string }[] = [
  { id: 'housing', label: 'Housing', labelFr: 'Logement' },
  { id: 'transport', label: 'Transport', labelFr: 'Transport' },
  { id: 'delivery', label: 'Delivery', labelFr: 'Livraison' },
  { id: 'jobs', label: 'Jobs', labelFr: 'Emploi' },
  { id: 'advice', label: 'Advice', labelFr: 'Conseil' },
  { id: 'health', label: 'Health', labelFr: 'Santé' },
  { id: 'products', label: 'Products', labelFr: 'Produits' },
];

export const aiSuggestions: { q: string; a: string; route?: string; routeLabel?: string }[] = [
  {
    q: 'I’m looking for housing in Milan',
    a: 'Ahla! I found 2 housing posts in Milan right now — a studio near Centrale for €390/mo and a member looking for a flatshare. The Explore tab, filtered to Housing · Milan, keeps you updated when new rooms appear.',
    route: '/explore?category=housing', routeLabel: 'Open Housing in Explore',
  },
  {
    q: 'Find me a ride to Tunis this weekend',
    a: 'There are 2 travelers flying to Tunis this month: Yassine (Paris → Tunis, 18 March, free, up to 5 kg) and Leïla (Lyon → Tunis, 21 March, €5/kg). Want me to open the Travelers hub so you can message them?',
    route: '/travelers', routeLabel: 'Open Travelers',
  },
  {
    q: 'What’s happening in Berlin this month?',
    a: 'The big one is the Tunisian community picnic at Tempelhofer Feld on Sunday 16 March — free entry, 48 people going, newcomers welcome. There’s also a malouf concert in Paris if you’re traveling.',
    route: '/events', routeLabel: 'See Events',
  },
];

// ---------------------------------------------------------------------------
// Reviews (Profile → Reviews). "Received" are about the current user;
// "Given" are reviews the current user wrote about others.
// ---------------------------------------------------------------------------

export const reviewsReceived: Review[] = [
  {
    id: 'rv1', person: people.sarah, rating: 5, service: 'Housing guest', city: 'Paris',
    date: '2 days ago', href: '/seller/sarah',
    text: 'Amina was welcoming, responsive and made everything easy.',
  },
  {
    id: 'rv2', person: people.karim, rating: 5, service: 'Traveler service', city: 'Berlin',
    date: '1 week ago', href: '/seller/karim',
    text: 'Very reliable and kind. The parcel arrived safely in Tunis.',
  },
  {
    id: 'rv3', person: people.leila, rating: 4, service: 'Community support', city: 'Lyon',
    date: '3 weeks ago', href: '/seller/leila',
    text: 'Helpful advice and quick communication. Recommended.',
  },
  {
    id: 'rv4', person: people.nour, rating: 5, service: 'Housing host', city: 'Marseille',
    date: '1 month ago', href: '/seller/nour',
    text: 'Respectful, punctual and left the apartment perfectly clean.',
  },
  {
    id: 'rv5', person: people.mehdi, rating: 5, service: 'Advice & mentorship', city: 'Paris',
    date: '1 month ago', href: '/seller/mehdi',
    text: 'Shared a trusted lawyer contact and followed up to check it worked out.',
  },
  {
    id: 'rv6', person: people.fatma, rating: 4, service: 'Tunisian products', city: 'Hamburg',
    date: '2 months ago', href: '/seller/fatma',
    text: 'Fresh couscous exactly as described, and a friendly handover.',
  },
];

export const reviewsGiven: Review[] = [
  {
    id: 'gv1', person: people.yassine, rating: 5, service: 'Ride to Lyon', city: 'Lyon',
    date: '5 days ago', href: '/seller/yassine',
    text: 'Smooth trip and great company — thank you for the lift, brother.',
  },
  {
    id: 'gv2', person: people.rim, rating: 5, service: 'Colocation', city: 'Milan',
    date: '2 weeks ago', href: '/seller/rim',
    text: 'Clean room, honest listing and a warm welcome to Milan.',
  },
  {
    id: 'gv3', person: people.amira, rating: 4, service: 'Job referral', city: 'Milan',
    date: '1 month ago', href: '/seller/amira',
    text: 'Pointed me to a real opening and helped with the CV. Appreciated.',
  },
];

export const reviewSummary = { average: 4.8, total: reviewsReceived.length + reviewsGiven.length };

// ---------------------------------------------------------------------------
// Notifications (Home bell → Notifications → related content)
// ---------------------------------------------------------------------------

export const notifications: AppNotification[] = [
  {
    id: 'n1', icon: 'like', title: 'Nour H. liked your moment',
    preview: '“Real Tunisian olive oil…”', time: '12m', unread: true,
    href: '/community/cp1',
  },
  {
    id: 'n2', icon: 'answer', title: 'Sarah M. answered your question',
    preview: 'Tap to read the answer', time: '1h', unread: true,
    href: '/community/cp2',
  },
  {
    id: 'n3', icon: 'best', title: 'Your answer was marked Best Answer',
    preview: 'Mehdi K.’s question about permits', time: '2h', unread: false,
    href: '/community/cp2',
  },
  {
    id: 'n4', icon: 'event', title: 'Picnic — Tempelhof is tomorrow',
    preview: '48 going · bring mint tea!', time: '5h', unread: false,
    href: '/event/e1',
  },
  {
    id: 'n5', icon: 'join', title: '3 new Tunisians joined near Paris',
    preview: 'Say ahla 👋', time: '1d', unread: false,
    href: '/(tabs)/explore',
  },
];
