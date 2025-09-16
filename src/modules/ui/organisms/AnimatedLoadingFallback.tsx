'use client';

import { Loader } from 'lucide-react';
import { Skeleton } from '@/ui';
import { cn } from '@/lib';

interface AnimatedLoadingFallbackProps {
  label: string;
  className?: string;
}

export function AnimatedLoadingFallback({
  label,
  className,
}: AnimatedLoadingFallbackProps) {
  return (
    <div
      className={cn(
        'rounded-lg w-full h-full flex-center py-4 flex-col-reverse relative overflow-hidden bg-muted',
        className
      )}
    >
      <div key='skeleton' className='w-full h-full space-y-4 p-4'>
        {/* Header skeleton */}
        <div className='space-y-2'>
          <Skeleton className='h-8 w-3/4' />
          <Skeleton className='h-4 w-1/2' />
        </div>

        {/* Content skeletons */}
        <div className='space-y-3'>
          <div className='flex items-center space-x-4'>
            <Skeleton className='h-12 w-12 rounded-full' />
            <div className='space-y-2 flex-1'>
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-4/5' />
            </div>
          </div>

          <div className='flex items-center space-x-4'>
            <Skeleton className='h-12 w-12 rounded-full' />
            <div className='space-y-2 flex-1'>
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-3/5' />
            </div>
          </div>

          <div className='flex items-center space-x-4'>
            <Skeleton className='h-12 w-12 rounded-full' />
            <div className='space-y-2 flex-1'>
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-2/3' />
            </div>
          </div>
        </div>

        {/* Grid skeletons */}
        <div className='grid grid-cols-2 gap-4 mt-6'>
          <Skeleton className='h-24 w-full' />
          <Skeleton className='h-24 w-full' />
          <Skeleton className='h-24 w-full' />
          <Skeleton className='h-24 w-full' />
        </div>
      </div>

      <div
        key='loader'
        className='w-full h-full flex flex-col items-center justify-center space-y-4'
      >
        <div>
          <Loader className='h-8 w-8 text-primary animate-spin' />
        </div>

        <div className='text-center'>
          <p className='text-lg font-medium text-foreground'>Getting {label}</p>
          <div className='flex justify-center mt-2'>
            <div className='h-1 bg-primary rounded-full max-w-32' />
          </div>
        </div>
      </div>
    </div>
  );
}
