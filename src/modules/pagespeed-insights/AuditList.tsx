import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Check, ChevronDown, X } from 'lucide-react';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@/ui';
import Markdown from 'react-markdown';
import AuditDetailsRenderer, { AuditDetails } from './DetailsComponent';
import { IconScore } from './IconScore';
import { motion } from 'framer-motion';
import { SimplifiedAudit } from '@/lib/helpers/filterAuditPerCatefory';

interface Props {
  audit: SimplifiedAudit;
}

export const AuditsList = ({ audit }: Props) => {
  const [showAll, setShowAll] = useState<boolean>(false);

  // Guard para details: solo pasamos si es objeto
  const detailsSafe: AuditDetails | undefined =
    audit.details && typeof audit.details === 'object'
      ? (audit.details as AuditDetails)
      : undefined;

  return (
    <div
      className={cn(
        'px-1 h-28 py-4 relative border transition-all duration-300 ease-in-out p-4 shadow rounded-lg',
        audit.scoreDisplayMode === 'notApplicable' && '!text-foreground/30',
        showAll && 'h-full'
      )}
    >
      <div className='flex items-center justify-between'>
        <div className='flex items-center justify-start gap-2 px-2'>
          <IconScore score={audit.score} />
          <h4 className='text-lg font-semibold'>{audit.title}</h4>
        </div>
        <Tooltip>
          <TooltipTrigger>
            <Button
              onClick={() => setShowAll(!showAll)}
              size={'icon'}
              variant={'ghost'}
              asChild
            >
              <ChevronDown
                className={cn(
                  'rotate-0 transition-all duration-700 ease-in-out',
                  showAll && 'rotate-180'
                )}
              />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {showAll ? 'Hide Details' : 'Show Details'}
          </TooltipContent>
        </Tooltip>
      </div>

      <div className='flex items-center justify-start gap-2 px-2'>
        <Check
          className={cn(
            'hidden rounded-full bg-success/10 size-4 text-success',
            audit.scoreDisplayMode !== 'numeric' &&
              audit.score === 1 &&
              '!block'
          )}
        />
        <X
          className={cn(
            'hidden rounded-full bg-destructive/10 size-4 text-destructive',
            audit.scoreDisplayMode !== 'numeric' &&
              audit.scoreDisplayMode !== 'notApplicable' &&
              audit.score !== 1 &&
              '!block'
          )}
        />
        <X
          className={cn(
            'hidden rounded-full bg-gray-300/10 size-4 text-gray-300',
            audit.scoreDisplayMode === 'notApplicable' && '!block'
          )}
        />
        <p>
          {audit.scoreDisplayMode === 'numeric'
            ? `Score: ${audit.score}`
            : audit.scoreDisplayMode === 'notApplicable'
            ? 'Not Applicable'
            : audit.scoreDisplayMode === 'informative'
            ? 'Informative'
            : `Audit: ${audit.score === 1 ? 'Passed' : 'Failed'}`}
        </p>
      </div>

      <span
        className={cn(
          'px-2 rounded-lg hidden max-w-18',
          audit.scoreDisplayMode === 'numeric' && 'flex flex-center',
          audit.score !== null &&
            audit.score < 0.5 &&
            'text-destructive bg-destructive/10',
          audit.score !== null &&
            audit.score >= 0.5 &&
            'text-warning bg-warning/10',
          audit.score !== null &&
            audit.score >= 0.9 &&
            'text-success bg-success/10'
        )}
      >
        {audit.displayValue}
      </span>

      {showAll && (
        <motion.div
          className='border rounded-lg p-4 bg-accent/20 text-accent-foreground flex flex-col gap-4 mt-6'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className='font-medium leading-relaxed'>
            <Markdown>{audit.description ?? ''}</Markdown>
          </div>
          {detailsSafe && <AuditDetailsRenderer details={detailsSafe} />}
        </motion.div>
      )}
    </div>
  );
};
