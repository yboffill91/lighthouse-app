import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, Info } from 'lucide-react';
import { Badge, Button, Tooltip, TooltipContent, TooltipTrigger } from '@/ui';
import Markdown from 'react-markdown';
import AuditDetailsRenderer, { AuditDetails } from './DetailsComponent';
import { IconScore } from './IconScore';
import { motion } from 'framer-motion';
import { SimplifiedAudit } from '@/lib/helpers/filterAuditPerCatefory';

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
            ' border-b border-dashed pb-2 transition-all duration-300 ease-initial min-h-12',
            showDetails && 'h-full'
          )}
        >
          <div className='flex items-center justify-between gap-2  px-2  py-1'>
            <div className='w-full md:flex-row flex-col   relative flex md:items-center gap-1'>
              <span className='flex items-center gap-2 '>
                <IconScore score={audit.score} />
                <h3 className='text-lg'>{audit.title}</h3>
              </span>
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
                <Badge variant={audit.score === 1 ? 'success' : 'destructive'}>
                  {audit.score === 1 ? 'Passed' : 'Failed'}
                </Badge>
              )}
            </div>
            <div className='flex-center'>
              {detailsSafe && (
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
              <Button variant={'ghost'} size='sm' asChild>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className='size-4 text-warning' />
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
        </div>
      )}
    </>
  );
};
