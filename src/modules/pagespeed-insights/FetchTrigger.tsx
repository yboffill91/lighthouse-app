'use client';

import { AnimatedLoadingFallback } from '@/ui';
import { PageSpeedReport } from './PageSpeedReport';
import { usePageSpeedStore } from '@/store/pageSpeedStore';
import { useEffect } from 'react';

interface PROPS {
  url: string;
}

export const FetchTrigger = ({ url }: PROPS) => {
  const isLoading = usePageSpeedStore((state) => state.loading);
  const getInsights = usePageSpeedStore((state) => state.fetchPageSpeedAll);
  const data = usePageSpeedStore((state) => state.data);

  useEffect(() => {
    const controller = new AbortController();

    getInsights(url);
    return () => {
      controller.abort();
    };
  }, [url, getInsights]);

  return (
    <>
      {isLoading || !data ? (
        <AnimatedLoadingFallback label={`Insight Report for ${url}`} />
      ) : (
        <PageSpeedReport />
      )}
    </>
  );
};
