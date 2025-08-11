export interface Property {
  id: string;
  title: string;
  location: string;
  size: string;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  images: string[];
  auction: {
    startTime: string;
    endTime: string;
    startBid: number;
    currentBid: number;
    highestBidder?: string;
  };
  value: number;
  description: string;
  rules: string[];
}
