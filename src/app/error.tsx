'use client';

import { Button } from '@/ui';
import { CircleFadingArrowUpIcon, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className='min-h-screen flex items-center justify-center bg-background'>
      <div className='text-center space-y-6 p-8'>
        <div className='space-y-2'>
          <h1 className='text-6xl font-bold text-destructive'>¡Oops!</h1>
          <h2 className='text-2xl font-semibold text-foreground'>
            Something went wrong
          </h2>
          <p className='text-muted-foreground max-w-md mx-auto'>
            An error has ocurred. Please try again!
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Button onClick={reset}>
            <CircleFadingArrowUpIcon /> Try Again
          </Button>
          <Button
            variant='outline'
            onClick={() => (window.location.href = '/')}
          >
            Back to Home <Home />
          </Button>
        </div>
        <pre>
          {error.name} :: {error.message}
        </pre>
      </div>
    </div>
  );
}
