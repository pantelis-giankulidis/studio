'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getAISuggestion } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Lightbulb } from 'lucide-react';
import type { Property } from '@/lib/types';

interface BiddingFormProps {
  property: Property;
}

export function BiddingForm({ property }: BiddingFormProps) {
  const [currentBid, setCurrentBid] = useState(property.auction.currentBid);
  const [isHighestBidder, setIsHighestBidder] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{ suggestedIncrement: number; reasoning: string } | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const { toast } = useToast();

  const formSchema = z.object({
    bidAmount: z.coerce.number().min(currentBid + 1, {
      message: `Your bid must be higher than the current bid of $${currentBid.toLocaleString()}.`,
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bidAmount: currentBid + 50,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setCurrentBid(values.bidAmount);
    setIsHighestBidder(true);
    form.reset({ bidAmount: values.bidAmount + 50 });
    toast({
      title: 'Bid Placed!',
      description: `You are now the highest bidder with a bid of $${values.bidAmount.toLocaleString()}.`,
      variant: 'default',
    });
  }

  async function handleGetAISuggestion() {
    setIsAiLoading(true);
    setAiSuggestion(null);
    const result = await getAISuggestion({
      currentBid: currentBid,
      propertyValue: property.value,
    });
    setIsAiLoading(false);

    if (result.success) {
      setAiSuggestion(result.data);
      form.setValue('bidAmount', currentBid + result.data.suggestedIncrement);
    } else {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Place Your Bid</CardTitle>
        <CardDescription>The current highest bid is ${currentBid.toLocaleString()}.</CardDescription>
        {isHighestBidder && (
          <div className="!mt-4">
            <Alert variant="default" className="bg-green-100 border-green-300 dark:bg-green-900/50 dark:border-green-700">
                <AlertTitle className="text-green-800 dark:text-green-300">You are the highest bidder!</AlertTitle>
            </Alert>
          </div>
        )}
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="bidAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Bid Amount</FormLabel>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-semibold">$</span>
                    <FormControl>
                      <Input type="number" placeholder="Enter your bid" {...field} className="text-lg" />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {aiSuggestion && (
              <Alert variant="default" className="bg-accent/50">
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>AI Suggestion</AlertTitle>
                <AlertDescription>
                  <p className="font-semibold">Suggesting an increment of ${aiSuggestion.suggestedIncrement.toLocaleString()}.</p>
                  <p className="text-xs text-muted-foreground mt-1">{aiSuggestion.reasoning}</p>
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter className="flex-col sm:flex-row gap-2">
            <Button type="submit" className="w-full sm:w-auto" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Place Bid
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleGetAISuggestion}
              disabled={isAiLoading}
              className="w-full sm:w-auto"
            >
              {isAiLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Get AI Suggestion
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
