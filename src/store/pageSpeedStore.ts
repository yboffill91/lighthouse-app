import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PageSpeedResponse } from '@/lib/helpers/google/pageSpeedClient';
import { fetcher } from '@/lib/helpers/fetcher';

interface StrategyData {
  response: PageSpeedResponse | null;
}

interface PageSpeedStore {
  data: {
    desktop: StrategyData;
    mobile: StrategyData;
  };
  loading: boolean;
  error: Error | null;
  fetchPageSpeedAll: (url: string) => Promise<void>;
}

export const usePageSpeedStore = create<PageSpeedStore>()(
  persist(
    (set) => ({
      data: {
        desktop: {
          response: null,
        },
        mobile: {
          response: null,
        },
      },
      error: null,
      loading: false,
      fetchPageSpeedAll: async (url: string) => {
        set({ loading: true, error: null });
        try {
          const [desktopData, mobileData] =
            await Promise.all<PageSpeedResponse>([
              fetcher(`api/pagespeed?url=${url}&strategy=desktop`),
              fetcher(`api/pagespeed?url=${url}&strategy=mobile`),
            ]);
          
          set({
            data: {
              desktop: {
                response: desktopData,
              },
              mobile: {
                response: mobileData,
              },
            },
            loading: false,
          });
        } catch (err) {
          if (err instanceof Error) {
            set({ error: err });
          } 
        }
      },
    }),
    { name: 'pagespeed-inshight-data' }
  )
);
