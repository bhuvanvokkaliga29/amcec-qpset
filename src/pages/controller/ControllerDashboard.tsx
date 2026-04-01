import { FileText, Clock, CheckCircle, AlertTriangle, ArrowRight, Users } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import controllerPhoto from '@/assets/controller-photo.jpg';

export default function ControllerDashboard() {
  const { assignments } = useApp();
  const navigate = useNavigate();

  const stats = {
    total: assignments.length,
    pending: assignments.filter(a => a.status === 'Pending').length,
    approved: assignments.filter(a => a.status === 'Approved').length,
    revision: assignments.filter(a => a.status === 'Revision Required').length,
    submitted: assignments.filter(a => a.status === 'Submitted').length,
  };

  const getFacultyName = (fId: number) => users.find(u => u.id === fId)?.name || 'Unknown';

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <div className="bg-primary rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={controllerPhoto} alt="Dr. Nandeeswar S B" className="h-14 w-14 rounded-full object-cover border-2 border-accent" />
            <div>
              <p className="text-white/60 text-sm">Welcome back,</p>
              <h1 className="font-serif text-xl font-bold text-white">Dr. Nandeeswar S B</h1>
              <p className="text-white/50 text-xs mt-0.5">Controller of Examinations • AMCEC</p>
            </div>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-white/50 text-xs">Completion Rate</p>
            <p className="text-2xl font-bold text-accent">{stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}%</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Assigned" value={stats.total} icon={FileText} />
        <StatCard title="Pending Review" value={stats.pending + stats.submitted} icon={Clock} color="text-warning" />
        <StatCard title="Approved" value={stats.approved} icon={CheckCircle} color="text-success" />
        <StatCard title="Revision Sent" value={stats.revision} icon={AlertTriangle} color="text-destructive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Quick Actions */}
        <div className="bg-card rounded-xl border p-5 space-y-3">
          <h2 className="font-serif text-base font-semibold text-foreground">Quick Actions</h2>
          <Button className="w-full justify-between bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => navigate('/controller/assign')}>
            Assign New Paper <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="w-full justify-between" onClick={() => navigate('/controller/review')}>
            Review Submissions <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="w-full justify-between" onClick={() => navigate('/controller/faculty')}>
            <span className="flex items-center gap-2"><Users className="h-4 w-4" /> Manage Faculty</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Status Summary */}
        <div className="bg-card rounded-xl border p-5">
          <h2 className="font-serif text-base font-semibold text-foreground mb-4">Paper Status Summary</h2>
          <div className="space-y-3">
            {[
              { label: 'Pending', count: stats.pending, color: 'bg-warning' },
              { label: 'Submitted', count: stats.submitted, color: 'bg-accent' },
              { label: 'Approved', count: stats.approved, color: 'bg-success' },
              { label: 'Revision Required', count: stats.revision, color: 'bg-destructive' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                  <span className="text-sm text-foreground">{item.label}</span>
                </div>
                <span className="text-sm font-semibold text-foreground">{item.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-1 h-2 rounded-full overflow-hidden bg-muted">
            {stats.total > 0 && (
              <>
                <div className="bg-warning" style={{ width: `${(stats.pending / stats.total) * 100}%` }} />
                <div className="bg-accent" style={{ width: `${(stats.submitted / stats.total) * 100}%` }} />
                <div className="bg-success" style={{ width: `${(stats.approved / stats.total) * 100}%` }} />
                <div className="bg-destructive" style={{ width: `${(stats.revision / stats.total) * 100}%` }} />
              </>
            )}
          </div>
        </div>

        {/* Faculty overview */}
        <div className="bg-card rounded-xl border p-5">
          <h2 className="font-serif text-base font-semibold text-foreground mb-3">Faculty Status</h2>
          <div className="space-y-3">
            {users.filter(u => u.role === 'faculty').slice(0, 5).map(f => {
              const fAssignment = assignments.find(a => a.facultyId === f.id);
              return (
                <div key={f.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {f.name.split(' ').slice(-1)[0][0]}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground">{f.name}</p>
                      <p className="text-[10px] text-muted-foreground">{f.subject?.split(' ').slice(0, 2).join(' ')}</p>
                    </div>
                  </div>
                  {fAssignment && <StatusBadge status={fAssignment.status} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-card rounded-xl border overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="font-serif text-base font-semibold text-foreground">Recent Activity</h2>
          <Button variant="ghost" size="sm" className="text-xs text-accent" onClick={() => navigate('/controller/reports')}>
            View All <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Faculty</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Subject</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Status</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Assigned</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Action</th>
              </tr>
            </thead>
            <tbody>
              {assignments.slice(0, 5).map(a => (
                <tr key={a.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-[10px]">
                        {getFacultyName(a.facultyId).split(' ').slice(-1)[0][0]}
                      </div>
                      <span className="font-medium text-xs">{getFacultyName(a.facultyId)}</span>
                    </div>
                  </td>
                  <td className="p-3 text-xs text-muted-foreground">{a.subject}</td>
                  <td className="p-3"><StatusBadge status={a.status} /></td>
                  <td className="p-3 text-xs text-muted-foreground">{a.assignedDate}</td>
                  <td className="p-3">
                    {a.status === 'Submitted' && (
                      <button onClick={() => navigate('/controller/review')} className="text-xs text-accent hover:underline font-medium">Review</button>
                    )}
                    {a.status === 'Pending' && <span className="text-xs text-muted-foreground">Awaiting</span>}
                    {a.status === 'Approved' && <span className="text-xs text-success font-medium">✓ Done</span>}
                    {a.status === 'Revision Required' && <span className="text-xs text-destructive font-medium">Revision Sent</span>}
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
