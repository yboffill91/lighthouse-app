import { FetchTriguer } from '@/modules/pagespeed-insights/FetchTriguer';
import { CardWrapper } from '@/ui';

interface Props {
  searchParams: Promise<{ url: string }>;
}

const PageSpeedInsightsPage = async ({ searchParams }: Props) => {
  const { url } = await searchParams;
  if (!url) {
    throw Error('No url recived');
  }

  return (
    <CardWrapper
      mainWrapper
      markableContent
      title='PageSpeed Insight Report'
      description={`Analized: ${url}`}
    >
      <FetchTriguer url={url} />
    </CardWrapper>
  );
};

export default PageSpeedInsightsPage;
