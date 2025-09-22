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
import { AuditStats } from './helpers/audits-stats';
import {
  CategoryKey,
  SimplifiedAudit,
} from '@/lib/helpers/filterAuditPerCatefory';
import { TooltipTrigger } from '@radix-ui/react-tooltip';

export const StatsInfo = ({
  auditsByCategories,
}: {
  auditsByCategories: Record<CategoryKey, SimplifiedAudit[]>;
}) => {
  const {
    failedAudits,
    notApplicableAudits,
    passedAudits,
    totalAudits,
    warningAudits,
  } = AuditStats(auditsByCategories);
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
        variant='outline'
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
    | 'outline';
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
