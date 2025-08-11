import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function ProfilePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader className="text-center">
            <Avatar className="mx-auto h-24 w-24 mb-4">
                <AvatarImage src="https://placehold.co/100x100.png" alt="User avatar" data-ai-hint="person" />
                <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          <CardTitle className="text-2xl">John Doe</CardTitle>
          <CardDescription>john.doe@example.com</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg">My Bids</h3>
            <div className="mt-2 border rounded-lg p-4 text-center text-muted-foreground">
              You have no active bids.
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Saved Properties</h3>
            <div className="mt-2 border rounded-lg p-4 text-center text-muted-foreground">
              You have no saved properties.
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
