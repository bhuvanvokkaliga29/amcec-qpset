import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { StatusBadge } from '@/components/StatusBadge';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Reports() {
  const { assignments } = useApp();

  const completionRate = assignments.length > 0
    ? Math.round((assignments.filter(a => a.status === 'Approved').length / assignments.length) * 100)
    : 0;

  const statusCounts = {
    pending: assignments.filter(a => a.status === 'Pending').length,
    submitted: assignments.filter(a => a.status === 'Submitted').length,
    approved: assignments.filter(a => a.status === 'Approved').length,
    revision: assignments.filter(a => a.status === 'Revision Required').length,
  };

  const hods = users.filter(u => u.role === 'hod');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">Overview of paper management activity</p>
        </div>
        <Button variant="outline" size="sm" className="text-xs">
          <Download className="h-3 w-3 mr-1" /> Export
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-foreground font-serif">{assignments.length}</p>
          <p className="text-xs text-muted-foreground">Total Papers</p>
        </div>
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-success font-serif">{completionRate}%</p>
          <p className="text-xs text-muted-foreground">Completion Rate</p>
        </div>
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-accent font-serif">{hods.length}</p>
          <p className="text-xs text-muted-foreground">Active HODs</p>
        </div>
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-primary font-serif">{users.filter(u => u.role === 'qpsetter').length}</p>
          <p className="text-xs text-muted-foreground">QP Setters</p>
        </div>
      </div>

      <div className="bg-card border rounded-xl p-5">
        <h3 className="font-serif text-base font-semibold mb-4 text-foreground">Status Breakdown</h3>
        <div className="space-y-3">
          {[
            { label: 'Pending', count: statusCounts.pending, color: 'bg-warning', total: assignments.length },
            { label: 'Submitted', count: statusCounts.submitted, color: 'bg-accent', total: assignments.length },
            { label: 'Approved', count: statusCounts.approved, color: 'bg-success', total: assignments.length },
            { label: 'Revision Required', count: statusCounts.revision, color: 'bg-destructive', total: assignments.length },
          ].map(item => (
            <div key={item.label}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-foreground">{item.label}</span>
                <span className="font-medium text-foreground">{item.count} ({item.total > 0 ? Math.round((item.count / item.total) * 100) : 0}%)</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.total > 0 ? (item.count / item.total) * 100 : 0}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border rounded-xl p-5">
        <h3 className="font-serif text-base font-semibold mb-4 text-foreground">Papers by Department (HOD)</h3>
        <div className="space-y-3">
          {hods.map(h => {
            const count = assignments.filter(a => a.hodId === h.id).length;
            const setterCount = users.filter(u => u.role === 'qpsetter' && u.hodId === h.id).length;
            return (
              <div key={h.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                    {h.name.split(' ').slice(-1)[0][0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{h.name}</p>
                    <p className="text-xs text-muted-foreground">{h.dept} • {setterCount} setters</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-foreground">{count} papers</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="font-serif text-base font-semibold text-foreground">All Assignments</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">HOD</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">QP Setter</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Subject</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Exam Type</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Due Date</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(a => {
                const hod = users.find(u => u.id === a.hodId);
                const setter = users.find(u => u.id === a.facultyId);
                return (
                  <tr key={a.id} className="border-b last:border-0 hover:bg-muted/20">
                    <td className="p-3 font-medium text-xs">{hod?.name || '—'}</td>
                    <td className="p-3 text-xs text-muted-foreground">{setter?.name || 'Unassigned'}</td>
                    <td className="p-3 text-xs text-muted-foreground">{a.subject}</td>
                    <td className="p-3 text-xs text-muted-foreground">{a.examType}</td>
                    <td className="p-3 text-xs text-muted-foreground">{a.dueDate}</td>
                    <td className="p-3"><StatusBadge status={a.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
