import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { StatusBadge } from '@/components/StatusBadge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Download, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const COLORS = ['hsl(38, 78%, 52%)', 'hsl(217, 91%, 60%)', 'hsl(142, 71%, 45%)', 'hsl(0, 84%, 60%)'];

export default function Reports() {
  const { assignments } = useApp();

  const statusData = [
    { name: 'Pending', count: assignments.filter(a => a.status === 'Pending').length },
    { name: 'Submitted', count: assignments.filter(a => a.status === 'Submitted').length },
    { name: 'Approved', count: assignments.filter(a => a.status === 'Approved').length },
    { name: 'Revision', count: assignments.filter(a => a.status === 'Revision Required').length },
  ];

  const facultyData = users.filter(u => u.role === 'faculty').map(f => ({
    name: f.name.replace('Prof. ', ''),
    papers: assignments.filter(a => a.facultyId === f.id).length,
  }));

  const completionRate = assignments.length > 0
    ? Math.round((assignments.filter(a => a.status === 'Approved').length / assignments.length) * 100)
    : 0;

  const timelineData = [
    { month: 'Jan', papers: 2 },
    { month: 'Feb', papers: 3 },
    { month: 'Mar', papers: assignments.length },
    { month: 'Apr', papers: 0 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Comprehensive overview of paper management</p>
        </div>
        <Button variant="outline" size="sm" className="text-xs">
          <Download className="h-3 w-3 mr-1" /> Export Report
        </Button>
      </div>

      {/* Summary stats */}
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
          <p className="text-3xl font-bold text-accent font-serif">{users.filter(u => u.role === 'faculty').length}</p>
          <p className="text-xs text-muted-foreground">Active Faculty</p>
        </div>
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-primary font-serif">2</p>
          <p className="text-xs text-muted-foreground">Schemes Active</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-serif text-base font-semibold mb-4">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={85} dataKey="count" label={({ name, count }) => `${name}: ${count}`}>
                {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-serif text-base font-semibold mb-4">Papers per Faculty</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={facultyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="papers" fill="hsl(38, 78%, 52%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-card border rounded-xl p-5">
        <h3 className="font-serif text-base font-semibold mb-4">Monthly Activity Timeline</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Line type="monotone" dataKey="papers" stroke="hsl(38, 78%, 52%)" strokeWidth={2} dot={{ fill: 'hsl(38, 78%, 52%)' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Full table */}
      <div className="bg-card border rounded-xl overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-serif text-base font-semibold">All Assignments</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-secondary/30">
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Faculty</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Subject</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Exam Type</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Due Date</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(a => (
                <tr key={a.id} className="border-b last:border-0 hover:bg-secondary/20">
                  <td className="p-3 font-medium text-xs">{users.find(u => u.id === a.facultyId)?.name}</td>
                  <td className="p-3 text-xs text-muted-foreground">{a.subject}</td>
                  <td className="p-3 text-xs text-muted-foreground">{a.examType}</td>
                  <td className="p-3 text-xs text-muted-foreground">{a.dueDate}</td>
                  <td className="p-3"><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
