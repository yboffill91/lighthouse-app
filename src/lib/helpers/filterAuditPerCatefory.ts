import { AuditDetails } from '@/modules/pagespeed-insights/DetailsComponent';
import { pagespeedonline_v5 } from 'googleapis';

export type LighthouseResult = pagespeedonline_v5.Schema$LighthouseResultV5;

export type SimplifiedAudit = {
  id: string;
  title: string;
  description?: string;
  score: number | null;
  displayValue?: string;
  scoreDisplayMode?: string;
  details?: AuditDetails;
};

export type CategoryKey =
  | 'performance'
  | 'accessibility'
  | 'seo'
  | 'best-practices';

const RELEVANT_AUDITS: Record<CategoryKey, string[]> = {
  performance: [
    'first-contentful-paint',
    'largest-contentful-paint',
    'total-blocking-time',
    'cumulative-layout-shift',
    'speed-index',
    'interactive',
    'unused-css-rules',
    'unminified-css',
    'unused-javascript',
    'unminified-javascript',
    'network-server-latency',
  ],
  'best-practices': [
    'uses-http2',
    'no-vulnerable-libraries',
    'image-aspect-ratio',
    'errors-in-console',
    'geolocation-on-start',
    'password-inputs-can-be-pasted',
  ],
  seo: [
    'meta-description',
    'link-text',
    'hreflang',
    'robots-txt',
    'canonical',
    'viewport',
    'font-size',
  ],
  accessibility: [
    'color-contrast',
    'image-alt',
    'label',
    'link-name',
    'document-title',
    'html-has-lang',
    'tabindex',
  ],
};

// Tipos auxiliares para auditar acceso seguro
type AuditsMap = NonNullable<LighthouseResult['audits']>;
type LighthouseAuditSchema = AuditsMap[keyof AuditsMap];

export function extractAudits(
  lhResult?: LighthouseResult
): Record<CategoryKey, SimplifiedAudit[]> {
  if (!lhResult?.audits || !lhResult.categories) {
    return {
      performance: [],
      'best-practices': [],
      seo: [],
      accessibility: [],
    };
  }

  const audits = lhResult.audits as AuditsMap;

  const mapAudits = (keys: string[]): SimplifiedAudit[] =>
    keys
      .map((id) => {
        const audit = audits[id] as LighthouseAuditSchema | undefined;
        if (!audit) return undefined;

        return {
          id,
          title: audit.title ?? id,
          description: audit.description ?? undefined,
          score: typeof audit.score === 'number' ? audit.score : null,
          displayValue: audit.displayValue ?? undefined,
          scoreDisplayMode: audit.scoreDisplayMode ?? undefined,
          details: audit.details ?? undefined,
        } as SimplifiedAudit;
      })
      .filter((a): a is SimplifiedAudit => a !== undefined)
      .slice(0, 20);

  return {
    performance: mapAudits(RELEVANT_AUDITS.performance),
    'best-practices': mapAudits(RELEVANT_AUDITS['best-practices']),
    seo: mapAudits(RELEVANT_AUDITS.seo),
    accessibility: mapAudits(RELEVANT_AUDITS.accessibility),
  };
}
