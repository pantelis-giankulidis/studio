import { properties } from '@/lib/data';
import { PropertyCard } from '@/components/property-card';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Properties for Auction</h1>
        <p className="mt-2 text-lg text-muted-foreground">Find your next rental home through our exclusive bidding platform.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
