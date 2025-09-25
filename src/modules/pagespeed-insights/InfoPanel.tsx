import { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  icon: LucideIcon;
  value: string;
}

export const InfoPanel = ({ label, icon: Icon, value }: Props) => {
  return (
    <div className='flex items-center gap-2 text-sm'>
      <Icon className='size-3 text-foreground/70' />{' '}
      <span className='text-foreground/70'>{label} :</span> {value}
    </div>
  );
};
