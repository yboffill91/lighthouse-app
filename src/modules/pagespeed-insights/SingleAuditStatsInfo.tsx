import React from 'react';
import { Badge, Tooltip, TooltipContent } from '@/ui';
import {
  CheckCircle,
  AlertCircle,
  XCircle,
  MinusCircle,
  BookOpenCheck,
  LucideIcon,
} from 'lucide-react';
import { SingleAuditStats } from './helpers/audits-stats';
import { SimplifiedAudit } from '@/lib/helpers/filterAuditPerCatefory';
import { TooltipTrigger } from '@radix-ui/react-tooltip';

export const SingleStatsInfo = ({ audit }: { audit: SimplifiedAudit[] }) => {
  const {
    failedAudits,
    notApplicableAudits,
    passedAudits,
    totalAudits,
    warningAudits,
  } = SingleAuditStats(audit);
  return (
    <div className='flex-center gap-2 my-8 '>
      <StatsBadge
        icon={CheckCircle}
        variant='success'
        value={passedAudits}
        content='Passed Audits'
      />
      <StatsBadge
        icon={AlertCircle}
        variant='warning'
        value={warningAudits}
        content='Warning Audits'
      />
      <StatsBadge
        icon={XCircle}
        variant='destructive'
        value={failedAudits}
        content='Failed Audits'
      />
      <StatsBadge
        icon={MinusCircle}
        variant='muted'
        value={notApplicableAudits}
        content='Not Applicable Audits'
      />
      <StatsBadge
        icon={BookOpenCheck}
        variant='secondary'
        value={totalAudits}
        content='Total Audits'
      />
    </div>
  );
};

interface PropsStatsBadge {
  icon: LucideIcon;
  variant:
    | 'default'
    | 'destructive'
    | 'success'
    | 'warning'
    | 'secondary'
    | 'outline'
    | 'muted';
  value: number;
  content: string;
}
export const StatsBadge = ({
  icon: Icon,
  variant,
  value,
  content,
}: PropsStatsBadge) => {
  return (
    <>
      {' '}
      {value !== 0 && (
        <Tooltip>
          <TooltipTrigger>
            <Badge variant={variant} className='flex items-center gap-1'>
              <Icon />
              {value}
            </Badge>
          </TooltipTrigger>
          <TooltipContent>{content}</TooltipContent>
        </Tooltip>
      )}
    </>
  );
};
