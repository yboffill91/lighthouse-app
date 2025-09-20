import { cn } from '@/lib/utils';
import { CircularProgress, Separator } from '@/modules/ui/athoms';

import React from 'react';
import { IconScore } from './IconScore';
import { getColor } from './helpers/getColor';

interface Props {
  avgScore: number;
  performanceScore: number;
  bestPracticesScore: number;
  accessibilityScore: number;
  seoScore: number;
}

export const ReportHeader = ({
  avgScore,
  performanceScore,
  bestPracticesScore,
  accessibilityScore,
  seoScore,
}: Props) => {
  const color = getColor({ score: avgScore });
  return (
    <header className={cn('flex-center flex-col   rounded-lg ')}>
      <div className='flex lg:flex-row flex-col items-center justify-evenly gap-6 bg-gradient-to-b from-transparent to-muted w-full rounded-lg my-4 p-4'>
        <div className='flex-center flex-col  gap-2  w-full  '>
          <p className={cn('text-7xl', `text-${color}`)}>
            {avgScore.toFixed(2)}
          </p>
          <h3
            className={`flex-center gap-2 text-xl font-semibold text-${color}`}
          >
            <IconScore score={avgScore} />
            Total Score
          </h3>
        </div>
      </div>
      <Separator className='mt-4' />

      <div className=' w-full container mx-auto max-w-3xl  text-center gap-2 grid md:grid-cols-4 grid-cols-2'>
        <ResultCard value={performanceScore} label='Performance' />
        <ResultCard value={bestPracticesScore} label='Best Practices' />
        <ResultCard value={seoScore} label='SEO' />
        <ResultCard value={accessibilityScore} label='Accessibility' />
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
    <div className={cn('h-full  rounded-lg p-2   flex-center flex-col')}>
      <CircularProgress value={value} size={50} strokeWidth={1} />
      <ResultCardFooter label={label} value={value} />
    </div>
  );
};

const ResultCardFooter = ({ label, value }: ResultCardProps) => {
  return (
    <div className='flex items-center gap-1 '>
      <IconScore score={value} />
      <p className='text-sm'>{label}</p>
    </div>
  );
};
