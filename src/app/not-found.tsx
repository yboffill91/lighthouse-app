'use client';
import { Button } from '@/ui';
import { ChevronLeft, Home } from 'lucide-react';
import Link from 'next/link';
export default function NotFound() {
  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-background'>
      <div className='text-center space-y-6 p-8'>
        <div className='space-y-2'>
          <h1 className='text-6xl font-bold text-primary'>404</h1>
          <h2 className='text-2xl font-semibold text-foreground'>
            Page Not Found
          </h2>
          <p className='text-muted-foreground max-w-md mx-auto'>
            We can&apos;t find this page for you.
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Button asChild>
            <Link href='/'>
              <Home />
              Back to Home
            </Link>
          </Button>
          <Button variant='outline' onClick={() => window.history.back()}>
            Back to Save <ChevronLeft />
          </Button>
        </div>
      </div>
    </div>
  );
}
