import { pagespeedProbe } from '@/lib/google/pageSpeedClient';
import { PageSpeedReport } from '@/modules/dashboard/pagespeed-insights/Tabs';
import { CardWrapper } from '@/modules/ui';

interface Props {
  searchParams: Promise<{ url: string }>;
}

const PageSpeedInsightsPage = async ({ searchParams }: Props) => {
  const { url } = await searchParams;
  if (!url) {
    throw Error('No url recived');
  }

  const [mobileInsight, desktopInsight] = await Promise.all([
    pagespeedProbe({ url, strategy: 'mobile' }),
    pagespeedProbe({ url, strategy: 'desktop' }),
  ]);

  return (
    <CardWrapper
      mainWrapper
      markableContent
      title='PageSpeed Insight Report'
      description={`Analized: ${url}`}
    >
      <PageSpeedReport
        desktopData={desktopInsight}
        mobileData={mobileInsight}
      />
    </CardWrapper>
  );
};

export default PageSpeedInsightsPage;
