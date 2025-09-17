'use client';

import { AnimatedLoadingFallback } from '@/ui';
import { PageSpeedReport } from './PageSpeedReport';
import { usePageSpeedStore } from '@/store/pageSpeedStore';
import { useEffect } from 'react';

interface PROPS {
  url: string;
}

export const FetchTriguer = ({ url }: PROPS) => {
  const isLoading = usePageSpeedStore((state) => state.loading);
  const insightData = usePageSpeedStore((state) => state.data);
  const getInsights = usePageSpeedStore((state) => state.fetchPageSpeedAll);

  useEffect(() => {
    const controller = new AbortController();

    getInsights(url);
    return () => {
      controller.abort();
    };
  }, [url, getInsights]);

  return (
    <>
      {isLoading ? (
        <AnimatedLoadingFallback label={`Insight Report for ${url}`} />
      ) : (
        <PageSpeedReport
          desktopData={insightData.desktop.response!}
          mobileData={insightData.mobile.response!}
        />
      )}
    </>
  );
};
