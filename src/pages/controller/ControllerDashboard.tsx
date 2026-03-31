import { FileText, Clock, CheckCircle, AlertTriangle, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import controllerPhoto from '@/assets/controller-photo.jpg';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['hsl(38, 78%, 52%)', 'hsl(217, 91%, 60%)', 'hsl(142, 71%, 45%)', 'hsl(0, 84%, 60%)'];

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

  const pieData = [
    { name: 'Pending', value: stats.pending },
    { name: 'Submitted', value: stats.submitted },
    { name: 'Approved', value: stats.approved },
    { name: 'Revision', value: stats.revision },
  ].filter(d => d.value > 0);

  const getFacultyName = (fId: number) => users.find(u => u.id === fId)?.name || 'Unknown';

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={controllerPhoto} alt="Dr. Nandeeswar S B" className="h-16 w-16 rounded-xl object-cover border-2 border-accent" />
            <div>
              <p className="text-primary-foreground/70 text-sm">Welcome back,</p>
              <h1 className="font-serif text-2xl font-bold">Dr. Nandeeswar S B</h1>
              <p className="text-primary-foreground/60 text-xs mt-0.5">Controller of Examinations • AMCEC</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-primary-foreground/10 rounded-xl p-3">
            <TrendingUp className="h-5 w-5 text-accent" />
            <div>
              <p className="text-xs text-primary-foreground/60">Completion Rate</p>
              <p className="text-lg font-bold">{stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Assigned" value={stats.total} icon={FileText} />
        <StatCard title="Pending Review" value={stats.pending} icon={Clock} color="text-warning" />
        <StatCard title="Approved" value={stats.approved} icon={CheckCircle} color="text-success" />
        <StatCard title="Revision Sent" value={stats.revision} icon={AlertTriangle} color="text-destructive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-card rounded-xl border p-5 space-y-3">
          <h2 className="font-serif text-base font-semibold">Quick Actions</h2>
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

        {/* Status Chart */}
        <div className="bg-card rounded-xl border p-5">
          <h2 className="font-serif text-base font-semibold mb-2">Status Overview</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Faculty overview mini */}
        <div className="bg-card rounded-xl border p-5">
          <h2 className="font-serif text-base font-semibold mb-3">Faculty Status</h2>
          <div className="space-y-3">
            {users.filter(u => u.role === 'faculty').slice(0, 4).map(f => {
              const fAssignment = assignments.find(a => a.facultyId === f.id);
              return (
                <div key={f.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">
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
          <h2 className="font-serif text-base font-semibold">Recent Activity</h2>
          <Button variant="ghost" size="sm" className="text-xs text-accent" onClick={() => navigate('/controller/reports')}>
            View All <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-secondary/30">
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Faculty</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Subject</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Status</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Assigned</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Action</th>
              </tr>
            </thead>
            <tbody>
              {assignments.slice(0, 5).map(a => (
                <tr key={a.id} className="border-b last:border-0 hover:bg-secondary/20 transition-colors">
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
