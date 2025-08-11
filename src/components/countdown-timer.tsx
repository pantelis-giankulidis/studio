'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CountdownTimerProps {
  endTime: string;
  variant?: 'default' | 'compact';
  onEnd?: () => void;
}

export default function CountdownTimer({ endTime, variant = 'default', onEnd }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const calculateTimeLeft = () => {
      const difference = +new Date(endTime) - +new Date();
      let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      } else {
        if(onEnd) onEnd();
      }
      return timeLeft;
    };
    
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime, isClient, onEnd]);

  if (!isClient) {
    return <span className={cn(variant === 'compact' ? 'font-medium' : 'text-2xl font-bold tracking-tighter')}>Loading...</span>;
  }
  
  const hasEnded = !timeLeft.days && !timeLeft.hours && !timeLeft.minutes && !timeLeft.seconds;

  if (hasEnded) {
    return <span className={cn(variant === 'compact' ? 'font-medium text-destructive' : 'text-2xl font-bold tracking-tighter text-destructive')}>Auction Ended</span>;
  }

  if (variant === 'compact') {
     return (
        <span className="font-medium">
            {timeLeft.days > 0 && `${timeLeft.days}d `}
            {timeLeft.hours > 0 && `${timeLeft.hours}h `}
            {timeLeft.minutes > 0 && `${timeLeft.minutes}m `}
            {`${timeLeft.seconds}s`}
        </span>
     )
  }

  return (
    <div className="flex space-x-4 text-center">
      <div>
        <div className="text-2xl font-bold tracking-tighter">{String(timeLeft.days).padStart(2, '0')}</div>
        <div className="text-xs text-muted-foreground">DAYS</div>
      </div>
      <div>
        <div className="text-2xl font-bold tracking-tighter">{String(timeLeft.hours).padStart(2, '0')}</div>
        <div className="text-xs text-muted-foreground">HOURS</div>
      </div>
      <div>
        <div className="text-2xl font-bold tracking-tighter">{String(timeLeft.minutes).padStart(2, '0')}</div>
        <div className="text-xs text-muted-foreground">MINUTES</div>
      </div>
      <div>
        <div className="text-2xl font-bold tracking-tighter">{String(timeLeft.seconds).padStart(2, '0')}</div>
        <div className="text-xs text-muted-foreground">SECONDS</div>
      </div>
    </div>
  );
}
