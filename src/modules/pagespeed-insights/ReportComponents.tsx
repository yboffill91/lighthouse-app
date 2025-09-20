import { usePageSpeedStore } from '@/store/pageSpeedStore';
import { cn } from '@/lib/utils';
import { ReportHeader } from './ReportHeader';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Separator,
  CardWrapper,
} from '@/ui';
import { AlertCircle, Calendar, ChevronDown, Clock, Link } from 'lucide-react';
import { InfoPanel } from './InfoPanel';
import { extractAudits } from '@/lib/helpers/filterAuditPerCatefory';
import { AuditsList } from './AuditList';
import { useState } from 'react';
import { ScreenshotTimeline } from './ScreenShootsTimeLine';
interface Props {
  dataOrigin: 'mobile' | 'desktop';
}

export const ReportPage = ({ dataOrigin }: Props) => {
  const [showWarning, setShowWarning] = useState(false);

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

  const screenShoot =
    returnedData.response?.lighthouseResult?.audits!['final-screenshot']
      ?.details?.data;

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

  const showWarningHandler = () => {
    setShowWarning(!showWarning);
  };

  return (
    <div className='flex-center flex-col gap-8 relative '>
      <div
        // title='Speed Insight Report'
        className={cn('w-full !lg:p-4 !p-1 z-40')}
      >
        <span
          className={cn(
            'absolute top-0 -z-10 left-0 w-full h-72 bg-gradient-to-b rounded-t-lg',
            avgScore <= 0.49
              ? 'from-destructive/10 via-transparent to-transparent '
              : avgScore > 0.49 && avgScore <= 0.89
              ? 'from-warning/10 via-transparent to-transparent '
              : 'from-success/10 via-transparent to-transparent '
          )}
        ></span>

        <ReportHeader
          avgScore={avgScore}
          performanceScore={performanceScore}
          bestPracticesScore={bestPracticesScore}
          accessibilityScore={accessibilityScore}
          seoScore={seoScore}
        />
        <div className='bg-accent/5 text-accent-foreground w-full p-6 grid lg:grid-cols-3 md:grid-cols-2 gap-4 rounded-t-lg'>
          <InfoPanel
            label='Audit Date'
            icon={Calendar}
            value={auditTimeStamp.toLocaleDateString()}
          />
          <InfoPanel label='Requested URL' icon={Link} value={requestedUrl} />
          <InfoPanel label='Response Timing' icon={Clock} value={timing} />
        </div>
        <Separator />
        {warnings?.length > 0 && (
          <div className={cn('my-4 p-2 rounded-lg bg-warning/5')}>
            <div className='w-full flex items-center gap-2 '>
              <div
                className='cursor-pointer flex items-center gap-2 justify-between w-full'
                onClick={showWarningHandler}
              >
                <span className='flex items-center gap-2'>
                  <AlertCircle className='text-warning' />
                  {warnings.length} Warnings{' '}
                </span>
                <ChevronDown
                  className={cn(
                    'ml-2 rotate-0 transition-transform duration-300 ease-in',
                    showWarning && 'rotate-180'
                  )}
                />
              </div>
            </div>
            {showWarning && (
              <Alert className=' my-4 overflow-x-auto'>
                <AlertCircle />
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>
                  {warnings.map((warning, index) => (
                    <p
                      key={index}
                      className='my-2 tracking-tight leading-tight'
                    >
                      {index + 1} - {warning}
                    </p>
                  ))}
                </AlertDescription>
              </Alert>
            )}
          </div>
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
