'use client';
import { Tabs, TabsList, TabsTrigger, TabsContent, Separator } from '@/ui';
import { Monitor, Smartphone } from 'lucide-react';
import { ReportPage } from './ReportComponents';

export const PageSpeedReport = () => {
  return (
    <Tabs
      defaultValue='mobile'
      className='w-full flex-center flex-col !z-40 lg:p-6 p-1 '
    >
      <TabsList className='w-full flex-center max-w-sm'>
        <TabsTrigger value='mobile'>
          <Smartphone />
          Mobile
        </TabsTrigger>
        <TabsTrigger value='desktop'>
          <Monitor />
          Desktop
        </TabsTrigger>
      </TabsList>
      <Separator />
      <div className='bg lg:container w-full mx-auto'>
        <TabsContent value='mobile' className='w-full'>
          <ReportPage dataOrigin='mobile' />

          <div className='border rounded-lg p-2  max-w-full'></div>
        </TabsContent>
        <TabsContent value='desktop' className='min-w-[70vw]'>
          <ReportPage dataOrigin='desktop' />
          <div className='border rounded-lg p-2  max-w-full'></div>
        </TabsContent>
      </div>
    </Tabs>
  );
};
