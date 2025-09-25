'use client';

import { PageSpeedReport } from './PageSpeedReport';
import { usePageSpeedStore } from '@/store/pageSpeedStore';
import { useEffect } from 'react';
import Loading from '@/app/loading';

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
        <Loading fallback={`Loading insight report for ${url}`} />
      ) : (
        <PageSpeedReport />
      )}
    </>
  );
};
