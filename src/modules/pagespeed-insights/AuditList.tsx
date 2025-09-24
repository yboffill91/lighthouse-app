import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Separator,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/ui';
import Markdown from 'react-markdown';
import AuditDetailsRenderer, { AuditDetails } from './DetailsComponent';
import { IconScore } from './IconScore';
import { motion } from 'framer-motion';
import { SimplifiedAudit } from '@/lib/helpers/filterAuditPerCatefory';
import { ValueScale } from './ValueScale';
import { parseSeconds } from './helpers/parser-seconds';

interface Props {
  audit: SimplifiedAudit;
}

export const AuditsList = ({ audit }: Props) => {
  const [showDetails, setShowDetails] = useState<boolean>(false);

  const showDetailsHandler = () => {
    setShowDetails(!showDetails);
  };
  const detailsSafe: AuditDetails | undefined =
    audit.details && typeof audit.details === 'object'
      ? (audit.details as AuditDetails)
      : undefined;

  return (
    <>
      {audit.scoreDisplayMode !== 'notApplicable' && (
        <div
          className={cn(
            'hover:bg-accent/20 rounded-lg hover:pl-2 relative transition-all',
            showDetails && 'h-full'
          )}
        >
          <div className='flex items-center justify-between gap-2  px-2  py-1'>
            <div className='w-full md:flex-row flex-col-reverse relative flex md:items-center gap-1'>
              <span className='flex items-center gap-2 '>
                <IconScore score={audit.score} />
                {audit.scoreDisplayMode !== 'binary' && audit.displayValue && (
                  <Badge
                    variant={
                      audit.score && audit.score < 0.5
                        ? 'destructive'
                        : audit.score && audit.score < 0.9
                        ? 'warning'
                        : 'success'
                    }
                  >
                    {audit.displayValue}
                  </Badge>
                )}
                {(audit.scoreDisplayMode === 'binary' ||
                  audit.scoreDisplayMode === 'metricSavings') && (
                  <Badge
                    variant={audit.score === 1 ? 'success' : 'destructive'}
                  >
                    {audit.score === 1 ? 'Passed' : 'Failed'}
                  </Badge>
                )}
              </span>
              <h3 className='text-lg'>{audit.title}</h3>
            </div>
            <div className='flex-center gap-2'>
              {detailsSafe &&
                audit.details?.items &&
                audit.details.items.length > 0 && (
                  <Button
                    variant={'ghost'}
                    size='sm'
                    onClick={showDetailsHandler}
                  >
                    <ChevronDown
                      className={cn(
                        'rotate-0 transition-transform duration-300 ease-ini text-primary',
                        showDetails && 'rotate-180'
                      )}
                    />
                  </Button>
                )}
              {(audit.id === 'first-contentful-paint' ||
                audit.id === 'total-blocking-time' ||
                audit.id === 'largest-contentful-paint' ||
                audit.id === 'cumulative-layout-shift' ||
                audit.id === 'interactive' ||
                audit.id === 'server-response-time' ||
                audit.id === 'speed-index') && (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant='outline' size={'icon'}>
                      <ChevronUp />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className='bg-card text-card-foreground'>
                    <DialogHeader>
                      <DialogTitle>
                        Graphical Representation of Metrics
                      </DialogTitle>
                    </DialogHeader>
                    <div className='flex-center min-w-full'>
                      {audit.id === 'total-blocking-time' && (
                        <ValueScale
                          success={199}
                          warning={590}
                          destructive={600}
                          value={parseSeconds(audit.displayValue)}
                        />
                      )}
                      {audit.id === 'largest-contentful-paint' && (
                        <ValueScale
                          success={2.4}
                          warning={3.9}
                          destructive={4}
                          value={parseSeconds(audit.displayValue)}
                        />
                      )}
                      {audit.id === 'cumulative-layout-shift' && (
                        <ValueScale
                          success={0.09}
                          warning={0.24}
                          destructive={0.25}
                          value={parseSeconds(
                            audit.displayValue ? audit.displayValue : '0.00 s'
                          )}
                        />
                      )}
                      {audit.id === 'interactive' && (
                        <ValueScale
                          success={3.7}
                          warning={7.2}
                          destructive={7.3}
                          value={parseSeconds(audit.displayValue)}
                        />
                      )}
                      {audit.id === 'speed-index' && (
                        <ValueScale
                          success={3.3}
                          warning={5.7}
                          destructive={5.8}
                          value={parseSeconds(audit.displayValue)}
                        />
                      )}
                      {audit.id === 'server-response-time' && (
                        <ValueScale
                          success={700}
                          warning={1799}
                          destructive={1800}
                          value={parseSeconds(audit.displayValue)}
                        />
                      )}
                      {audit.id === 'first-contentful-paint' && (
                        <ValueScale
                          success={1.7}
                          warning={2.9}
                          destructive={3}
                          value={parseSeconds(
                            audit.displayValue !== null
                              ? audit.displayValue
                              : '0.00 s'
                          )}
                        />
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              )}
              <Button variant={'ghost'} size='sm' asChild>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className='size-4 opacity-50' />
                  </TooltipTrigger>
                  <TooltipContent className='container max-w-sm'>
                    <Markdown>{audit.description ?? ''}</Markdown>
                  </TooltipContent>
                </Tooltip>
              </Button>
            </div>
          </div>
          {showDetails && (
            <motion.div
              className='my-4'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {detailsSafe && <AuditDetailsRenderer details={detailsSafe} />}
            </motion.div>
          )}
          <Separator className='md:hidden' />
        </div>
      )}
    </>
  );
};
