import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getPropertyById } from '@/lib/data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import CountdownTimer from '@/components/countdown-timer';
import { BiddingForm } from '@/components/bidding-form';
import { BedDouble, Bath, Car, Users, Gavel, FileText } from 'lucide-react';

interface PropertyPageProps {
  params: {
    id: string;
  };
}

export default function PropertyPage({ params }: PropertyPageProps) {
  const property = getPropertyById(params.id);

  if (!property) {
    notFound();
  }
  
  const amenityIcons: { [key: string]: React.ReactNode } = {
    'Bedrooms': <BedDouble className="h-5 w-5 text-primary" />,
    'Bathrooms': <Bath className="h-5 w-5 text-primary" />,
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <Carousel className="rounded-lg overflow-hidden shadow-lg">
            <CarouselContent>
              {property.images.map((src, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-w-4 aspect-h-3">
                    <Image
                      src={src}
                      alt={`${property.title} image ${index + 1}`}
                      width={800}
                      height={600}
                      className="object-cover w-full h-full"
                      data-ai-hint="house interior"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
           <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2"><FileText className="text-primary"/>Description</h2>
              <p className="mt-2 text-muted-foreground">{property.description}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2"><Gavel className="text-primary"/>Auction Rules</h2>
              <ul className="mt-2 list-disc list-inside space-y-1 text-muted-foreground">
                {property.rules.map((rule, i) => <li key={i}>{rule}</li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight font-headline">{property.title}</h1>
            <p className="text-lg text-muted-foreground">{property.location}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-card rounded-lg border flex flex-col items-center justify-center text-center">
                  <BedDouble className="h-6 w-6 text-primary mb-1"/>
                  <span className="font-semibold">{property.bedrooms}</span>
                  <span className="text-xs text-muted-foreground">Bedrooms</span>
              </div>
               <div className="p-4 bg-card rounded-lg border flex flex-col items-center justify-center text-center">
                  <Bath className="h-6 w-6 text-primary mb-1"/>
                  <span className="font-semibold">{property.bathrooms}</span>
                  <span className="text-xs text-muted-foreground">Bathrooms</span>
              </div>
               <div className="p-4 bg-card rounded-lg border flex flex-col items-center justify-center text-center">
                  <Users className="h-6 w-6 text-primary mb-1"/>
                  <span className="font-semibold">{property.size}</span>
                  <span className="text-xs text-muted-foreground">Size</span>
              </div>
          </div>

           <div>
            <h3 className="font-semibold mb-2">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map(amenity => <Badge variant="secondary" key={amenity}>{amenity}</Badge>)}
            </div>
          </div>

          <div className="p-6 bg-card rounded-lg border">
            <h3 className="font-bold text-center text-lg mb-2">Auction ends in:</h3>
            <div className="flex justify-center">
              <CountdownTimer endTime={property.auction.endTime} />
            </div>
          </div>

          <BiddingForm property={property} />
        </div>
      </div>
    </div>
  );
}
