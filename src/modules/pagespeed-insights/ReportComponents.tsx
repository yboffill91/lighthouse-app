import { usePageSpeedStore } from '@/store/pageSpeedStore';
import { cn } from '@/lib/utils';
import { ReportHeader } from './ReportHeader';
import {
  Separator,
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Card,
  CardContent,
  Dialog,
  Button,
  DialogHeader,
  DialogTitle,
  DialogContent,
  DialogTrigger,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/ui';
import {
  AlertTriangle,
  BookOpenCheck,
  Calendar,
  CheckCircle,
  Clock,
  Gauge,
  Info,
  Link,
  MinusCircle,
  XCircle,
} from 'lucide-react';
import { InfoPanel } from './InfoPanel';
import { extractAudits } from '@/lib/helpers/filterAuditPerCatefory';
import { AuditsList } from './AuditList';
import { ScreenshotTimeline } from './ScreenShootsTimeLine';
import { SingleStatsInfo } from './SingleAuditStatsInfo';
import { AuditStats } from './helpers/audits-stats';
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

  const lightHouseVersion =
    returnedData.response?.lighthouseResult?.lighthouseVersion;

  // console.log('data -->', returnedData.response?.lighthouseResult?.stackPacks);
  const warnings = returnedData.response?.lighthouseResult?.runWarnings ?? [];

  const {
    failedAudits,
    notApplicableAudits,
    passedAudits,
    totalAudits,
    warningAudits,
  } = AuditStats(auditsByCategories);
  // console.log(auditsByCategories);

  return (
    <div className='flex-center flex-col gap-8 relative '>
      <div className={cn('w-full !lg:p-4 !p-1 z-40')}>
        <span
          className={cn(
            'absolute top-0 -z-10 left-0 w-full h-96 bg-gradient-to-b rounded-t-lg  ',
            avgScore <= 0.49
              ? 'from-destructive/10 dark:from-destructive/20 '
              : avgScore > 0.49 && avgScore <= 0.89
              ? 'from-warning/10 dark:from-warning/20'
              : 'dark:from-success/20 from-success/10'
          )}
        ></span>

        <ReportHeader
          avgScore={avgScore}
          performanceScore={performanceScore}
          bestPracticesScore={bestPracticesScore}
          accessibilityScore={accessibilityScore}
          seoScore={seoScore}
        />

        <div className='w-full flex-center p-6'>
          <Tooltip>
            <TooltipTrigger>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant={'outline'}>
                    <Info />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Audit&apos;s Info</DialogTitle>
                  </DialogHeader>
                  <Card className='container max-w-4xl mx-auto mb-4 p-0'>
                    <CardContent>
                      <Accordion
                        type='single'
                        className='w-full my-4'
                        collapsible
                      >
                        <AccordionItem value='item-1'>
                          <AccordionTrigger>
                            <div className='flex items-center gap-2'>
                              <Info className='size-4' />
                              Audit Info
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <InfoPanel
                              label='Audit Date'
                              icon={Calendar}
                              value={auditTimeStamp.toLocaleDateString()}
                            />

                            <InfoPanel
                              label='Requested URL'
                              icon={Link}
                              value={requestedUrl}
                            />
                            <InfoPanel
                              label='Response Timing in Seconds'
                              icon={Clock}
                              value={timing}
                            />
                            <InfoPanel
                              label='Light House Version'
                              icon={Gauge}
                              value={lightHouseVersion ?? 'No Data'}
                            />
                            <InfoPanel
                              label='Passed Audits'
                              icon={CheckCircle}
                              value={passedAudits.toString() ?? 'No Data'}
                            />
                            <InfoPanel
                              label='Warnings'
                              icon={AlertTriangle}
                              value={warningAudits.toString() ?? 'No Data'}
                            />
                            <InfoPanel
                              label='Failed Audits'
                              icon={XCircle}
                              value={failedAudits.toString() ?? 'No Data'}
                            />
                            <InfoPanel
                              label='Not Applicable'
                              icon={MinusCircle}
                              value={
                                notApplicableAudits.toString() ?? 'No Data'
                              }
                            />
                            <InfoPanel
                              label='Total Audits'
                              icon={BookOpenCheck}
                              value={totalAudits.toString() ?? 'No Data'}
                            />
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {warnings?.length > 0 && (
                        <Accordion type='single' collapsible className=' my-4'>
                          <AccordionItem value='item-1'>
                            <AccordionTrigger className='text-warning'>
                              Show {warnings.length} Warnings
                            </AccordionTrigger>
                            <AccordionContent className='text-warning max-w-sm'>
                              <ol>
                                {warnings.map((warning, idx) => (
                                  <li key={idx} className='my-3'>
                                    {idx + 1} - {warning}
                                  </li>
                                ))}
                              </ol>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      )}
                    </CardContent>
                  </Card>
                </DialogContent>
              </Dialog>
            </TooltipTrigger>
            <TooltipContent>Show Audit&apos;s Info</TooltipContent>
          </Tooltip>
        </div>
        <Separator />

        <div className='border-0 bg-transparent shadow-none mt-6'>
          <ScreenshotTimeline
            screenshots={screenShots}
            deviceType={dataOrigin}
          />
          <Card className='my-4'>
            <Tabs defaultValue='performance'>
              <TabsList className='mx-auto text-sm '>
                <TabsTrigger value='performance'>Performance</TabsTrigger>
                <TabsTrigger value='best-practices'>Best Practices</TabsTrigger>
                <TabsTrigger value='seo'>SEO</TabsTrigger>
                <TabsTrigger value='accessibility'>Accessibility</TabsTrigger>
              </TabsList>
              <TabsContent value='performance'>
                <div className='my-2'>
                  <div className='w-full '>
                    <SingleStatsInfo audit={auditsByCategories.performance} />
                    {auditsByCategories.performance.map((audit) => {
                      return <AuditsList audit={audit} key={audit.id} />;
                    })}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value='best-practices'>
                <div>
                  <div className='w-full '>
                    <SingleStatsInfo
                      audit={auditsByCategories['best-practices']}
                    />

                    {auditsByCategories['best-practices'].map((audit) => {
                      return <AuditsList audit={audit} key={audit.id} />;
                    })}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value='seo'>
                <div>
                  <div className='w-full '>
                    <SingleStatsInfo audit={auditsByCategories.seo} />

                    {auditsByCategories.seo.map((audit) => {
                      return <AuditsList audit={audit} key={audit.id} />;
                    })}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value='accessibility'>
                {' '}
                <div>
                  <div className='w-full  '>
                    <SingleStatsInfo audit={auditsByCategories.accessibility} />

                    {auditsByCategories.accessibility.map((audit) => {
                      return <AuditsList audit={audit} key={audit.id} />;
                    })}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
};
