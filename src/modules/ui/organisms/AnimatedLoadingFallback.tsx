'use client';

import { Skeleton } from '@/ui';
import { cn } from '@/lib';
import { ThreeDot } from 'react-loading-indicators';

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
        'rounded-lg w-full h-full flex-center p-4 flex-col-reverse relative overflow-hidden bg-muted relative',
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
        className='w-full h-full flex gap-4 items-center justify-center space-y-4'
      >
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card rounded-lg p-6 border border-primary '>
          <ThreeDot
            variant='brick-stack'
            color='#32cd32'
            size='medium'
            text=''
            textColor=''
          />
        </div>

        <div className='text-center animate-pulse'>
          <p className='text-lg font-medium text-foreground'>
            Getting <span className='text-primary'>{label}</span>
          </p>
          <div className='flex justify-center mt-2'>
            <div className='h-1 bg-primary rounded-full max-w-32' />
          </div>
        </div>
      </div>
    </div>
  );
}
