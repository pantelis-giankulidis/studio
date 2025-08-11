import Link from 'next/link';
import Image from 'next/image';
import type { Property } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Tag } from 'lucide-react';
import CountdownTimer from './countdown-timer';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const isAuctionActive = new Date(property.auction.endTime) > new Date();

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
      <Link href={`/property/${property.id}`} className="block">
        <div className="relative h-56 w-full">
          <Image
            src={property.images[0]}
            alt={property.title}
            layout="fill"
            objectFit="cover"
            data-ai-hint="house exterior"
          />
           <Badge className="absolute top-2 right-2" variant={isAuctionActive ? "default" : "secondary"}>
             {isAuctionActive ? "Active Auction" : "Auction Ended"}
           </Badge>
        </div>
      </Link>
      <CardHeader>
        <CardTitle className="text-lg font-headline truncate">
          <Link href={`/property/${property.id}`} className="hover:text-primary transition-colors">{property.title}</Link>
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{property.location}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex justify-between items-center text-sm mb-4">
           <div className="flex items-center gap-2">
             <Tag className="h-4 w-4 text-primary" />
             <span className="font-semibold">Current Bid:</span>
             <span className="font-bold text-foreground">${property.auction.currentBid.toLocaleString()}</span>
           </div>
        </div>
         <div className="flex items-center gap-2 text-sm text-muted-foreground">
             <Clock className="h-4 w-4 text-primary" />
             <span className="font-semibold">Time Left:</span>
             {isAuctionActive ? <CountdownTimer endTime={property.auction.endTime} variant="compact" /> : <span>Ended</span>}
         </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/property/${property.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
