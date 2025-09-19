import { cn } from '@/lib/utils';
import { CircularProgress, Separator } from '@/modules/ui/athoms';
import { Triangle, Square, Circle, Zap } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import { CardWrapper } from '../ui';

interface Props {
  avgScore: number;
  performanceScore: number;
  bestPracticesScore: number;
  accessibilityScore: number;
  seoScore: number;
  screenShoot: string;
}

export const ReportHeader = ({
  avgScore,
  performanceScore,
  bestPracticesScore,
  accessibilityScore,
  seoScore,
  screenShoot,
}: Props) => {
  return (
    <header className={cn('flex-center flex-col   rounded-lg ')}>
      <div className=' w-full container mx-auto max-w-3xl  text-center gap-2 grid md:grid-cols-4 grid-cols-2'>
        <ResultCard value={performanceScore} label='Performance' />
        <ResultCard value={bestPracticesScore} label='Best Practices' />
        <ResultCard value={seoScore} label='SEO' />
        <ResultCard value={accessibilityScore} label='Accessibility' />
      </div>
      <Separator className='mt-4' />

      <div className='flex lg:flex-row flex-col items-center justify-evenly gap-6 bg-gradient-to-b from-transparent to-muted w-full rounded-lg my-4 p-4'>
        <div className='flex-center flex-col  gap-2  lg:border-r border-b lg:border-b-0 w-full  '>
          <CardWrapper
            title={
              <div className='flex items-center gap-1 bg-muted w-full rounded-lg '>
                <Zap className='bg-primary rounded-lg p-1 text-primary-foreground' />{' '}
                <h3 className='text-accent-foreground'>Total Score:</h3>
              </div>
            }
            description='The score is calculated according to the averages obtained in the categories.'
          >
            <div className='w-full flex-center mb-4'>
              <CircularProgress
                value={avgScore}
                showValue
                size={120}
                strokeWidth={3}
                fontSize='xl'
              />
            </div>
            <div className='container max-w-lg flex-center   rounded-lg text-accent-foreground p-2'>
              <div className='flex-center gap-6 border-r  px-4 bg-destructive/10 rounded-s-lg'>
                <Triangle className='text-destructive size-3 fill-destructive' />{' '}
                <p className='text-destructive text-sm'>- 0.49</p>
              </div>
              <div className='flex-center gap-2 border-r px-4 bg-warning/10'>
                <Square className='text-warning size-3 fill-warning' />{' '}
                <p className='text-warning text-sm'>0.5-0.89</p>
              </div>{' '}
              <div className='flex-center bg-success/10 gap-2 px-4 rounded-e-lg'>
                <Circle className='text-success size-3 fill-success ' />{' '}
                <p className='text-success text-sm'>0.9 +</p>
              </div>
            </div>
          </CardWrapper>
        </div>

        <div className='flex-center flex-col w-full  '>
          <div className='flex-center flex-col gap-2   rounded-lg'>
            <Image
              src={screenShoot}
              alt='ScreenShoot'
              width={1024}
              height={1024}
              unoptimized
              className='object-center object-contain h-72 rounded-lg w-full shadow-2xl border-2 border-background'
            />
          </div>
        </div>
      </div>
    </header>
  );
};

interface ResultCardProps {
  label: string;
  value: number;
}
export const ResultCard = ({ label, value }: ResultCardProps) => {
  return (
    <div>
      <CardWrapper
        footer={<ResultCardFooter value={value} label={label} />}
        className={cn(
          'h-full  border-2',
          value >= 0.9
            ? 'border-success '
            : value >= 0.5 && value < 0.9
            ? 'border-warning '
            : 'border-destructive '
        )}
      >
        <CircularProgress value={value} size={80} strokeWidth={1} />
      </CardWrapper>
    </div>
  );
};

const ResultCardFooter = ({ label, value }: ResultCardProps) => {
  return (
    <div className='flex items-center gap-1 '>
      {value >= 0.9 ? (
        <Circle className='text-success size-3 fill-success ' />
      ) : value >= 0.5 && value < 0.9 ? (
        <Square className='text-warning size-3 fill-warning' />
      ) : (
        <Triangle className='text-destructive size-3 fill-destructive' />
      )}
      <p className='text-sm'>{label}</p>
    </div>
  );
};
