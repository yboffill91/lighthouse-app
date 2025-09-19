import { FetchTrigger } from '@/modules/pagespeed-insights/FetchTrigger';
import { Separator } from '@/ui';
import { BookOpenText } from 'lucide-react';

interface Props {
  searchParams: Promise<{ url: string }>;
}

const PageSpeedInsightsPage = async ({ searchParams }: Props) => {
  const { url } = await searchParams;
  if (!url) {
    throw Error('No url received');
  }

  return (
    <div className='lg:p-6 p-1 bg-card rounded-lg border relative'>
      <div className='mt-2 mb-6 bg-accent rounded-lg p-2'>
        <div className='flex items-center gap-2'>
          <BookOpenText />
          <h1 className='text-lg text-accent-foreground'>
            Page Speed Insight&apos;s Report
          </h1>
        </div>

        <p className='text-xs text-accent-foreground'>Analyzed: {url}</p>
      </div>
      <Separator className='mb-4' />
      <FetchTrigger url={url} />
    </div>
  );
};

export default PageSpeedInsightsPage;
