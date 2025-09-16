'use client';
import { PageSpeedResponse } from '@/lib/google/pageSpeedClient';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/ui';
import { Monitor, Smartphone } from 'lucide-react';
import { Suspense } from 'react';

interface Props {
  mobileData: PageSpeedResponse;
  desktopData: PageSpeedResponse;
}

export const PageSpeedReport = ({ mobileData, desktopData }: Props) => {
  return (
    <Tabs defaultValue='mobile' className='w-full flex-center flex-col '>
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
      <TabsContent value='mobile'>
        {/* <ReportPage dataOrigin='mobile' /> */}

        <div className='border rounded-lg p-2 bg-black max-w-[90dvw]'>
          <h1>Mobile Data</h1>
          <Suspense fallback={<p>Loading Mobile Data</p>}>
            <div>{JSON.stringify(mobileData)}</div>
          </Suspense>
        </div>
      </TabsContent>
      <TabsContent value='desktop'>
        {/* <ReportPage dataOrigin='desktop' /> */}
        <div className='border rounded-lg p-2 bg-black max-w-[90dvw]'>
          <h1>Desktop Data</h1>
          <Suspense fallback={<p>Loading Mobile Data</p>}>
            <div>{JSON.stringify(desktopData)}</div>
          </Suspense>
        </div>
      </TabsContent>
    </Tabs>
  );
};
