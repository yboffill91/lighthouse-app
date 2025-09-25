import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden',
  {
    variants: {
      variant: {
        default:
          'border-transparent dark:bg-primary/10 dark:text-primary bg-primary/50 text-foreground',
        secondary:
          'border-transparent dark:bg-secondary/10 dark:text-secondary bg-secondary/50 text-foreground [a&]:hover:bg-secondary/90',
        destructive:
          'border-transparent  dark:bg-destructive/10 dark:text-destructive bg-destructive/50 text-foreground',
        outline:
          'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground',
        success:
          'dark:bg-success/10 bg-success/50 text-foreground border-transparent dark:text-success [a&]:hover:bg-success/90',
        warning:
          'dark:bg-warning/10 border-transparent dark:text-warning bg-warning/50 text-foreground [a&]:hover:bg-warning/90',
        muted:
          'bg-muted border-transparent text-muted-foreground [a&]:hover:bg-warning/90',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'span';

  return (
    <Comp
      data-slot='badge'
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
