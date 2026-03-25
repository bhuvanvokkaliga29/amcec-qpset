import { cn } from '@/lib/utils';

type StatusType = 'Pending' | 'Submitted' | 'Approved' | 'Revision Required';

const statusStyles: Record<StatusType, string> = {
  'Pending': 'bg-warning/15 text-warning border-warning/30',
  'Submitted': 'bg-blue-500/15 text-blue-600 border-blue-500/30',
  'Approved': 'bg-success/15 text-success border-success/30',
  'Revision Required': 'bg-destructive/15 text-destructive border-destructive/30',
};

export const StatusBadge = ({ status }: { status: StatusType }) => (
  <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', statusStyles[status] || 'bg-muted text-muted-foreground')}>
    {status}
  </span>
);
