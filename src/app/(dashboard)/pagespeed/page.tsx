import { FetchTrigger } from '@/modules/pagespeed-insights/FetchTrigger';

interface Props {
  searchParams: Promise<{ url: string }>;
}

const PageSpeedInsightsPage = async ({ searchParams }: Props) => {
  const { url } = await searchParams;
  if (!url) {
    throw Error('No url received');
  }

  return (
    <div className='rounded-lg bg-background'>
      <FetchTrigger url={url} />
    </div>
  );
};

export default PageSpeedInsightsPage;
