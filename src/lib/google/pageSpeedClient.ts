import { pagespeedonline_v5 } from 'googleapis';

export type PageSpeedResponse =
  pagespeedonline_v5.Schema$PagespeedApiPagespeedResponseV5;

interface OPTIONS {
  url: string;
  strategy: 'desktop' | 'mobile';
}

export async function pagespeedProbe({
  url,
  strategy,
}: OPTIONS): Promise<PageSpeedResponse> {
  const pageSpeedUrl = process.env.PAGE_SPEED_URL;
  const pageSpeedKey = process.env.PAGE_SPEED_ONLINE_API_KEY;
  const controller = new AbortController();
  const { signal } = controller;
  const hintUrl = `${pageSpeedUrl}?url=https://${url}&key=${pageSpeedKey}&category=performance&category=best-practices&category=seo&category=accessibility&strategy=${strategy}`;

  if (!pageSpeedKey || !pageSpeedUrl) {
    throw Error(
      'We missed up with enviroments variables, please contact support'
    );
  }

  const response = await fetch(hintUrl, { signal });
  if (!response.ok)
    throw Error(`We gat a problem trying to get ${url}. Try again`);
  return await (response.json() as PageSpeedResponse);
}
