export type Kind = 'offer' | 'request';

export type CategoryId =
  | 'housing'
  | 'transport'
  | 'delivery'
  | 'jobs'
  | 'advice'
  | 'health'
  | 'products'
  | 'events'
  | 'fundraisers';

export interface Person {
  id: string;
  name: string;
  initial: string;
  color: string;
  verified: boolean;
  city: string;
  rating?: number;
  memberSince: string;
  tagline?: string;
  deliveries?: number;
}

export type IllustrationName =
  | 'archDoor'
  | 'archWindow'
  | 'sunSea'
  | 'bunting'
  | 'picnic'
  | 'concert'
  | 'flower'
  | 'route'
  | 'parcel'
  | 'oliveBranch'
  | 'teapot'
  | 'ceramics'
  | 'jasmine'
  | 'hands'
  | 'briefcase'
  | 'stethoscope'
  | 'couscous'
  | 'nightSky';

export interface Listing {
  id: string;
  kind: Kind;
  category: CategoryId;
  title: string;
  description: string;
  price?: string;
  priceNote?: string;
  free?: boolean;
  location: string;
  city: string;
  distanceKm?: number;
  timeAgo: string;
  user: Person;
  anonymous?: boolean;
  anonymousContact?: string;
  illustration: IllustrationName;
  tint: string;
  amenities?: string[];
  urgency?: string;
  route?: { from: string; to: string; date: string };
}

export interface EventItem {
  id: string;
  title: string;
  day: string;
  month: string;
  weekday: string;
  time: string;
  venue: string;
  city: string;
  category: 'Culture' | 'Food' | 'Sport' | 'Community' | 'Music';
  organizer: Person;
  organizerNote: string;
  going: number;
  free: boolean;
  price?: string;
  about: string;
  illustration: IllustrationName;
  tint: string;
  dark?: boolean;
}

export interface Fundraiser {
  id: string;
  title: string;
  official: boolean;
  organizer: string;
  organizerVerified: boolean;
  collected: number;
  target: number;
  currency: string;
  contributors: number;
  daysLeft: number;
  story: string;
  city: string;
  supporters: { name: string; amount: number; timeAgo: string }[];
  externalUrl: string;
  tint: string;
}

export interface Trip {
  id: string;
  kind: Kind; // offer = "I travel, I can carry" · request = "I need transport"
  from: string;
  fromAirport: string;
  fromTime: string;
  to: string;
  toAirport: string;
  toTime: string;
  date: string;
  traveler: Person;
  capacity: string;
  free: boolean;
  price?: string;
  items: string[];
  note?: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  seller: Person;
  city: string;
  rating: number;
  reviews: number;
  description: string;
  illustration: IllustrationName;
  tint: string;
}

export interface MatchProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  origin: string;
  interests: string[];
  verified: boolean;
  bio: string;
  gradient: [string, string];
  initial: string;
}

export interface Message {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  person: Person;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  context: { label: string; title: string; subtitle: string; tint: string; illustration: IllustrationName };
  messages: Message[];
}

// ---------------------------------------------------------------------------
// Community posts (Moments, Questions, Information, Recommendations, General)
// Separate from OFFER / REQUEST service listings.
// ---------------------------------------------------------------------------

export type CommunityPostType = 'moment' | 'question' | 'info' | 'recommendation' | 'general';

export interface CommunityComment {
  id: string;
  person: Person;
  text: string;
  timeAgo: string;
  likes: number;
  /** Written by the signed-in demo user */
  mine?: boolean;
  replies: CommunityComment[];
}

export interface CommunityPost {
  id: string;
  type: CommunityPostType;
  person: Person;
  location: string;
  timeAgo: string;
  text: string;
  /** Optional media (prototype: illustration placeholder) */
  illustration?: IllustrationName;
  tint?: string;
  mediaLabel?: string;
  likes: number;
  comments: CommunityComment[];
  /** Question posts: id of the answer marked Best Answer by the author */
  bestAnswerId?: string;
  /** Written by the signed-in demo user */
  mine?: boolean;
}

export interface Moment {
  id: string;
  person: Person;
  text: string;
  timeAgo: string;
  illustration: IllustrationName;
  tint: string;
  likes: number;
}

export interface Review {
  id: string;
  person: Person;
  rating: number;
  service: string;
  city: string;
  date: string;
  text: string;
  /** Optional target to open when the card is tapped. */
  href?: string;
}

export interface AppNotification {
  id: string;
  icon: 'like' | 'answer' | 'best' | 'event' | 'join';
  title: string;
  preview: string;
  time: string;
  unread: boolean;
  /** Route opened when the row is tapped. */
  href: string;
}
