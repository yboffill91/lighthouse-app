import { usePageSpeedStore } from '@/store/pageSpeedStore';
import { cn } from '@/lib/utils';
import { ReportHeader } from './ReportHeader';
import { Separator, CardWrapper, Accordion, AccordionItem } from '@/ui';
import { Calendar, Clock, Info, Link } from 'lucide-react';
import { InfoPanel } from './InfoPanel';
import { extractAudits } from '@/lib/helpers/filterAuditPerCatefory';
import { AuditsList } from './AuditList';
import { ScreenshotTimeline } from './ScreenShootsTimeLine';
import { StatsInfo } from './StatsInfo';
import { AccordionContent, AccordionTrigger } from '@radix-ui/react-accordion';
interface Props {
  dataOrigin: 'mobile' | 'desktop';
}

export const ReportPage = ({ dataOrigin }: Props) => {
  const data = usePageSpeedStore((state) => state.data);

  const returnedData = dataOrigin === 'mobile' ? data.mobile : data.desktop;
  const performanceScore =
    returnedData.response?.lighthouseResult?.categories?.performance?.score ??
    0;
  const bestPracticesScore =
    returnedData.response?.lighthouseResult?.categories!['best-practices']
      ?.score ?? 0;
  const accessibilityScore =
    returnedData.response?.lighthouseResult?.categories?.accessibility?.score ??
    0;
  const seoScore =
    returnedData.response?.lighthouseResult?.categories?.seo?.score ?? 0;

  const avgScore =
    (performanceScore + bestPracticesScore + accessibilityScore + seoScore) / 4;

  const auditsByCategories = extractAudits(
    returnedData?.response?.lighthouseResult
  );

  const screenShotsData =
    returnedData?.response?.lighthouseResult?.audits?.['screenshot-thumbnails'];
  const screenShots = screenShotsData?.details?.items ?? [];

  const auditTimeStamp = new Date(
    returnedData.response?.analysisUTCTimestamp ?? new Date()
  );

  const requestedUrl =
    returnedData.response?.lighthouseResult?.requestedUrl ?? '';

  const timing = (
    (returnedData.response?.lighthouseResult?.timing?.total ?? 1) / 1000
  ).toFixed(2);

  const warnings = returnedData.response?.lighthouseResult?.runWarnings ?? [];

  return (
    <div className='flex-center flex-col gap-8 relative '>
      <div
        // title='Speed Insight Report'
        className={cn('w-full !lg:p-4 !p-1 z-40')}
      >
        <span
          className={cn(
            'absolute top-0 -z-10 left-0 w-full h-96 bg-gradient-to-b rounded-t-lg',
            avgScore <= 0.49
              ? 'from-destructive/10 '
              : avgScore > 0.49 && avgScore <= 0.89
              ? 'from-warning/10  '
              : 'from-success/10  '
          )}
        ></span>

        <ReportHeader
          avgScore={avgScore}
          performanceScore={performanceScore}
          bestPracticesScore={bestPracticesScore}
          accessibilityScore={accessibilityScore}
          seoScore={seoScore}
        />
        <StatsInfo auditsByCategories={auditsByCategories} />

        <div className='flex-center flex-wrap gap-1 w-full my-4 container mx-auto max-w-3xl '>
          <InfoPanel
            label='Audit Date'
            icon={Calendar}
            value={auditTimeStamp.toLocaleDateString()}
          />
          <InfoPanel label='Requested URL' icon={Link} value={requestedUrl} />
          <InfoPanel
            label='Response Timing in Seconds'
            icon={Clock}
            value={timing}
          />
        </div>
        <Separator />
        {warnings?.length > 0 && (
          <Accordion type='single' collapsible className='w-full my-4'>
            <AccordionItem value='item-1'>
              <AccordionTrigger>
                <Info /> Show Warnings {warnings.length}
              </AccordionTrigger>
              <AccordionContent>
                {warnings.map((warning, idx) => (
                  <p key={idx}>{warning}</p>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
        <CardWrapper
          className='border-0 bg-transparent shadow-none'
          title={'Metrics'}
        >
          <ScreenshotTimeline
            screenshots={screenShots}
            deviceType={dataOrigin}
          />
          <CardWrapper
            markableContent
            className='my-2 !px-0  !mx-0 border-0'
            title='Performance'
          >
            <div className='w-full '>
              {auditsByCategories.performance.map((audit) => {
                return <AuditsList audit={audit} key={audit.id} />;
              })}
            </div>
          </CardWrapper>
          <CardWrapper
            title='Best Practices'
            className='my-2 !px-0  !mx-0 border-0'
            markableContent
          >
            <div className='w-full '>
              {auditsByCategories['best-practices'].map((audit) => {
                return <AuditsList audit={audit} key={audit.id} />;
              })}
            </div>
          </CardWrapper>
          <CardWrapper
            title='SEO'
            className='my-2 !px-0  !mx-0 border-0'
            markableContent
          >
            <div className='w-full '>
              {auditsByCategories.seo.map((audit) => {
                return <AuditsList audit={audit} key={audit.id} />;
              })}
            </div>
          </CardWrapper>
          <CardWrapper
            title='Accessibility'
            className='my-2 !px-0  !mx-0 border-0'
            markableContent
          >
            <div className='w-full '>
              {auditsByCategories.accessibility.map((audit) => {
                return <AuditsList audit={audit} key={audit.id} />;
              })}
            </div>
          </CardWrapper>
        </CardWrapper>
      </div>
    </div>
  );
};
