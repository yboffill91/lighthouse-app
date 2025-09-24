import { FetchTrigger } from '@/modules/pagespeed-insights/FetchTrigger';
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
    <div className='rounded-lg bg-card'>
      <div className='mt-2 mx-2 mb-6 bg-primary/10  rounded-lg p-2 flex items-center gap-2'>
        <div className='flex-center bg-primary text-primary-foreground rounded-lg p-2 '>
          <BookOpenText />
        </div>
        <div>
          <h1 className='text-lg text-primary'>
            Page Speed Insight&apos;s Report
          </h1>

          <p className='text-xs text-primary'>Analyzed: {url}</p>
        </div>
      </div>
      <FetchTrigger url={url} />
    </div>
  );
};

export default PageSpeedInsightsPage;
