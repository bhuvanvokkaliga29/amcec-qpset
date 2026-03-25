import { FileText, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { useNavigate } from 'react-router-dom';

export default function ControllerDashboard() {
  const { assignments } = useApp();
  const navigate = useNavigate();

  const stats = {
    total: assignments.length,
    pending: assignments.filter(a => a.status === 'Pending').length,
    approved: assignments.filter(a => a.status === 'Approved').length,
    revision: assignments.filter(a => a.status === 'Revision Required').length,
  };

  const getFacultyName = (fId: number) => users.find(u => u.id === fId)?.name || 'Unknown';

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-foreground mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Assigned" value={stats.total} icon={FileText} />
        <StatCard title="Pending Review" value={stats.pending} icon={Clock} color="text-warning" />
        <StatCard title="Approved" value={stats.approved} icon={CheckCircle} color="text-success" />
        <StatCard title="Revision Requested" value={stats.revision} icon={AlertTriangle} color="text-destructive" />
      </div>

      <div className="bg-card rounded-lg border shadow-sm">
        <div className="p-4 border-b">
          <h2 className="font-serif text-lg font-semibold">Recent Activity</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-secondary/50">
                <th className="text-left p-3 font-medium text-muted-foreground">Faculty Name</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Subject</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Assigned Date</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(a => (
                <tr key={a.id} className="border-b last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="p-3 font-medium">{getFacultyName(a.facultyId)}</td>
                  <td className="p-3 text-muted-foreground">{a.subject}</td>
                  <td className="p-3"><StatusBadge status={a.status} /></td>
                  <td className="p-3 text-muted-foreground">{a.assignedDate}</td>
                  <td className="p-3">
                    {a.status === 'Submitted' && (
                      <button onClick={() => navigate('/controller/review')} className="text-xs text-accent hover:underline font-medium">Review</button>
                    )}
                    {a.status === 'Pending' && (
                      <span className="text-xs text-muted-foreground">Awaiting</span>
                    )}
                    {a.status === 'Approved' && (
                      <span className="text-xs text-success font-medium">Done</span>
                    )}
                    {a.status === 'Revision Required' && (
                      <span className="text-xs text-destructive font-medium">Revision Sent</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
