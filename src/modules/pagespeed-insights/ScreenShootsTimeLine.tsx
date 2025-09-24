'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Clock, Monitor, Smartphone, ZoomIn, X, Clock1 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from '@/ui';

interface Screenshot {
  data: string;
  timing: number;
}

interface ScreenshotTimelineProps {
  screenshots: Screenshot[];
  title?: string;
  deviceType?: 'mobile' | 'desktop';
  className?: string;
}

export function ScreenshotTimeline({
  screenshots = [],
  title = 'Loading Timeline',
  deviceType = 'mobile',
  className,
}: ScreenshotTimelineProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  if (!screenshots || screenshots.length === 0) {
    return (
      <Card className={cn('w-full', className)}>
        <CardHeader className='text-center pb-4'>
          <CardTitle className='flex items-center justify-center gap-2 text-lg'>
            <Clock className='h-5 w-5 text-muted-foreground' />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='flex flex-col items-center justify-center py-12 text-center'>
            <Badge>
              {deviceType === 'mobile' ? (
                <Smartphone className='h-8 w-8 text-muted-foreground' />
              ) : (
                <Monitor className='h-8 w-8 text-muted-foreground' />
              )}
            </Badge>
            <h3 className='text-lg font-semibold text-muted-foreground mb-2'>
              No screenshots available
            </h3>
            <p className='text-sm text-muted-foreground max-w-sm'>
              Screenshots will appear here once the loading process begins. Each
              screenshot captures the page at different loading stages.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className={cn('w-full', className)}>
        <CardHeader className='pb-4'>
          <CardTitle className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <Clock className='h-5 w-5' />
              {title}
            </div>
            <Badge className='flex items-center gap-1' variant={'outline'}>
              {deviceType === 'mobile' ? (
                <Smartphone className='h-3 w-3' />
              ) : (
                <Monitor className='h-3 w-3' />
              )}
              {deviceType}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='relative'>
            {/* Timeline line */}
            <div className='absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 z-0' />

            {/* Screenshots container */}
            <div className='flex gap-4 overflow-x-auto pb-4 relative z-10 justify-evenly w-full '>
              {screenshots.map((screenshot, index) => (
                <div key={index} className='flex-shrink-0 relative'>
                  {/* Timeline dot */}
                  <div className='absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full border-2 border-background z-20' />

                  {/* Screenshot card */}
                  <div className='mt-4 group'>
                    <div className='relative bg-muted rounded-lg overflow-hidden border shadow-sm hover:shadow-md transition-all duration-200'>
                      <Image
                        src={screenshot.data || '/placeholder.svg'}
                        alt={`Screenshot at ${screenshot.timing}ms`}
                        width={120}
                        height={200}
                        className='h-64 w-full'
                        unoptimized
                      />

                      {/* Overlay with zoom button */}
                      <div className='absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center'>
                        <Button
                          size='sm'
                          variant='secondary'
                          className='opacity-0 group-hover:opacity-100 transition-opacity duration-200'
                          onClick={() => setSelectedImage(index)}
                        >
                          <ZoomIn className='h-4 w-4' />
                        </Button>
                      </div>
                    </div>

                    {/* Timing badge */}
                    <div className='mt-2 text-center'>
                      <Badge className='text-xs' variant={'outline'}>
                        <Clock1 /> {screenshot.timing}ms
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress indicator */}
            <div className='mt-4 flex justify-between text-xs text-muted-foreground'>
              <span>Start</span>
              <span>{screenshots[screenshots.length - 1]?.timing}ms total</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal for enlarged image */}
      {selectedImage !== null && (
        <div
          className='fixed inset-0 bg-background/80 backdrop-blur-lg flex items-center justify-center z-50 p-4'
          onClick={() => setSelectedImage(null)}
        >
          <div
            className='relative max-w-md max-h-[500px]'
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              size='sm'
              variant='secondary'
              className='absolute -top-12 right-0 z-10'
              onClick={() => setSelectedImage(null)}
            >
              <X className='h-4 w-4' />
            </Button>
            <Image
              src={screenshots[selectedImage].data || '/placeholder.svg'}
              alt={`Screenshot at ${screenshots[selectedImage].timing}ms`}
              width={300}
              height={700}
              className='max-w-full h-96 object-contain rounded-lg'
              unoptimized
            />
            <div className='absolute bottom-4 left-1/2 -translate-x-1/2'>
              <Badge className='bg-black/50 text-white' variant={'outline'}>
                <Clock /> {screenshots[selectedImage].timing}ms
              </Badge>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
