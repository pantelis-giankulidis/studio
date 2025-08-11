import type { Property } from './types';
import { addHours, addDays } from 'date-fns';

const now = new Date();

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Downtown Loft',
    location: 'New York, NY',
    size: '1,200 sqft',
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['Gym', 'Rooftop Deck', 'In-unit Laundry', 'Doorman'],
    images: [
      'https://placehold.co/800x600.png',
      'https://placehold.co/800x600.png',
      'https://placehold.co/800x600.png',
    ],
    auction: {
      startTime: now.toISOString(),
      endTime: addHours(now, 48).toISOString(),
      startBid: 3000,
      currentBid: 3250,
      highestBidder: 'user123',
    },
    value: 550000,
    description: 'A stunning modern loft in the heart of the city. Features high ceilings, large windows, and state-of-the-art appliances. Perfect for urban living.',
    rules: ['Bids must be in increments of at least $50.', 'Winning bidder must sign lease within 48 hours.', 'No pets allowed.'],
  },
  {
    id: '2',
    title: 'Cozy Suburban Home',
    location: 'Austin, TX',
    size: '2,500 sqft',
    bedrooms: 4,
    bathrooms: 3,
    amenities: ['Swimming Pool', 'Backyard', 'Garage', 'Fireplace'],
    images: [
      'https://placehold.co/800x600.png',
      'https://placehold.co/800x600.png',
      'https://placehold.co/800x600.png',
    ],
    auction: {
      startTime: now.toISOString(),
      endTime: addDays(now, 5).toISOString(),
      startBid: 2800,
      currentBid: 2800,
    },
    value: 750000,
    description: 'Charming suburban home with a spacious backyard and a beautiful pool. Ideal for families looking for comfort and space.',
    rules: ['Bids must be in increments of at least $100.', 'Winning bidder must provide proof of income.'],
  },
  {
    id: '3',
    title: 'Sunny Beachfront Condo',
    location: 'Miami, FL',
    size: '900 sqft',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['Beach Access', 'Ocean View', 'Balcony', 'Community Pool'],
    images: [
      'https://placehold.co/800x600.png',
      'https://placehold.co/800x600.png',
    ],
    auction: {
      startTime: now.toISOString(),
      endTime: addHours(now, 12).toISOString(),
      startBid: 2200,
      currentBid: 2400,
      highestBidder: 'user456',
    },
    value: 420000,
    description: 'Wake up to the sound of waves in this beautiful beachfront condo. Enjoy stunning ocean views from your private balcony.',
    rules: ['Minimum rental term of 6 months.', 'No smoking.'],
  },
  {
    id: '4',
    title: 'Rustic Mountain Cabin',
    location: 'Denver, CO',
    size: '1,500 sqft',
    bedrooms: 3,
    bathrooms: 2,
    amenities: ['Hot Tub', 'Mountain View', 'Fireplace', 'Ski-in/Ski-out'],
    images: [
      'https://placehold.co/800x600.png',
      'https://placehold.co/800x600.png',
      'https://placehold.co/800x600.png',
    ],
    auction: {
      startTime: now.toISOString(),
      endTime: addDays(now, 7).toISOString(),
      startBid: 4000,
      currentBid: 4150,
    },
    value: 680000,
    description: 'A cozy cabin retreat with breathtaking mountain views. The perfect getaway for nature lovers and outdoor enthusiasts.',
    rules: ['Bids must be in increments of at least $50.', '4-wheel drive vehicle recommended in winter.'],
  },
];

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}
