import { LucideIcon } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent, Badge } from '@/ui';

interface Props {
  label: string;
  icon: LucideIcon;
  value: string;
}

export const InfoPanel = ({ label, icon: Icon, value }: Props) => {
  return (
    <Badge className='border border-primary px-0 py-0 ' variant={'default'}>
      <Tooltip>
        <div className=''>
          <TooltipTrigger className=' flex items-center gap-2'>
            <Icon className='bg-primary text-secondary-foreground p-1 size-6 stroke-2 fill-destructive/20' />
            <p className='pe-4'>{value}</p>
          </TooltipTrigger>
        </div>
        <TooltipContent>
          <p>{label}</p>
        </TooltipContent>
      </Tooltip>
    </Badge>
  );
};
