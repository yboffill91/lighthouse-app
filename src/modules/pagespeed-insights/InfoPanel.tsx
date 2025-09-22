import { LucideIcon } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent, Badge } from '@/ui';

interface Props {
  label: string;
  icon: LucideIcon;
  value: string;
}

export const InfoPanel = ({ label, icon: Icon, value }: Props) => {
  return (
    <Badge className='px-0 py-0 pr-2'>
      <Tooltip>
        <div className=''>
          <TooltipTrigger className='flex items-center gap-2'>
            <Icon className='bg-secondary text-secondary-foreground p-1' />
            <p className='text-sm'>{value}</p>
          </TooltipTrigger>
        </div>
        <TooltipContent>
          <p>{label}</p>
        </TooltipContent>
      </Tooltip>
    </Badge>
  );
};
