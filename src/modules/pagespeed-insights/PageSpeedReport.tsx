'use client';
import { Tabs, TabsList, TabsTrigger, TabsContent, Separator } from '@/ui';
import { Monitor, Smartphone } from 'lucide-react';
import { ReportPage } from './ReportComponents';

export const PageSpeedReport = () => {
  return (
    <Tabs defaultValue='mobile' className='w-full flex-center flex-col p-6 '>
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
      <div className='p-4'>
        <TabsContent value='mobile'>
          <ReportPage dataOrigin='mobile' />

          <div className='border rounded-lg p-2  max-w-full'></div>
        </TabsContent>
        <TabsContent value='desktop'>
          <ReportPage dataOrigin='desktop' />
          <div className='border rounded-lg p-2  max-w-full'></div>
        </TabsContent>
      </div>
    </Tabs>
  );
};
