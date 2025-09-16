import { AnimatedLoadingFallback, CardWrapper } from '@/ui';
import React from 'react';

const HomePage = () => {
  return (
    <div>
      <CardWrapper
        mainWrapper
        title='SEO GMB Tool'
        description='By Tamer Digital LLC'
        className='min-h-[90dvh]'
      >
        <AnimatedLoadingFallback label='Home Page' />
      </CardWrapper>
    </div>
  );
};

export default HomePage;
