import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color?: string;
}

export const StatCard = ({ title, value, icon: Icon, color = 'text-accent' }: StatCardProps) => (
  <div className="bg-card rounded-lg border shadow-sm p-5 flex items-center gap-4">
    <div className={`p-3 rounded-lg bg-accent/10 ${color}`}>
      <Icon className="h-6 w-6" />
    </div>
    <div>
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="text-2xl font-bold text-foreground font-serif">{value}</p>
    </div>
  </div>
);
