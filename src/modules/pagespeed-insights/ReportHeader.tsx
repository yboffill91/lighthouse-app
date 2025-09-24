import { cn } from '@/lib/utils';
import { Badge, CircularProgress } from '@/modules/ui';

import React from 'react';
import { IconScore } from './IconScore';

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
  return (
    <header className={cn('flex-center flex-col   rounded-lg  ')}>
      <div className='flex lg:flex-row flex-col items-center justify-evenly gap-6  w-full p-4  container mx-auto max-w-sm'>
        <div className='flex-center flex-col  gap-2  w-full   '>
          <CircularProgress value={avgScore} fontSize='xl' />
          <Badge variant={'outline'}>
            <IconScore score={avgScore} />
            Total Score
          </Badge>
        </div>
      </div>
      <div className='  container mx-auto w-sm sm:w-lg  text-center gap-2 grid sm:grid-cols-4 grid-cols-2 bg-accent dark:bg-muted p-2 rounded-lg '>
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
    <div className={cn('h-full  rounded-lg p-2   flex-center flex-col gap-2 ')}>
      <CircularProgress value={value} size={60} strokeWidth={5} />
      <ResultCardFooter label={label} value={value} />
    </div>
  );
};

const ResultCardFooter = ({ label, value }: ResultCardProps) => {
  return (
    <Badge variant={'outline'}>
      <IconScore score={value} />
      {label}
    </Badge>
  );
};
