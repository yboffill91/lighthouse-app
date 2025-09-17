'use client';

import { useEffect, useState } from 'react';
import { PageSpeedResponse } from '@/lib/google/pageSpeedClient';
import { fetcher } from '@/lib/fetcher';
import { AnimatedLoadingFallback } from '@/ui';
import { PageSpeedReport } from './PageSpeedReport';

interface PROPS {
  url: string;
}

export const FetchTriguer = ({ url }: PROPS) => {
  const [isError, setIsError] = useState<Error | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mobilePageSpeedInsight, setMobilePageSpeedInsight] =
    useState<PageSpeedResponse | null>(null);

  const [desktopPageSpeedInsight, setDesktopPageSpeedInsight] =
    useState<PageSpeedResponse | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const getInsight = async () => {
      setIsLoading(true);
      try {
        const [desktopData, mobileData] = await Promise.all<PageSpeedResponse>([
          fetcher(`api/pagespeed?url=${url}&strategy=mobile`),
          fetcher(`api/pagespeed?url=${url}&strategy=mobile`),
        ]);

        setDesktopPageSpeedInsight(desktopData);
        setMobilePageSpeedInsight(mobileData);
      } catch (error) {
        if (error instanceof Error) {
          setIsError(error);
        }
      } finally {
        setIsLoading(false);
      }
    };

    getInsight();

    return () => {
      controller.abort();
    };
  }, [url]);

  return (
    <>
      {isLoading && (
        <AnimatedLoadingFallback label={`Insight Report for ${url}`} />
      )}
      {isError && <p>{isError.message}</p>}
      {mobilePageSpeedInsight && desktopPageSpeedInsight && (
        <PageSpeedReport
          desktopData={desktopPageSpeedInsight}
          mobileData={mobilePageSpeedInsight}
        />
      )}
    </>
  );
};
