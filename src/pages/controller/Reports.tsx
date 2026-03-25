import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { StatusBadge } from '@/components/StatusBadge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['hsl(38, 78%, 52%)', 'hsl(142, 71%, 45%)', 'hsl(0, 84%, 60%)', 'hsl(217, 91%, 60%)'];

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

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-foreground mb-6">Reports</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-card border rounded-lg p-5">
          <h3 className="font-serif text-lg font-semibold mb-4">Paper Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="count" label={({ name, count }) => `${name}: ${count}`}>
                {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border rounded-lg p-5">
          <h3 className="font-serif text-lg font-semibold mb-4">Papers per Faculty</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={facultyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="papers" fill="hsl(38, 78%, 52%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card border rounded-lg shadow-sm">
        <div className="p-4 border-b">
          <h3 className="font-serif text-lg font-semibold">All Assignments Summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-secondary/50">
                <th className="text-left p-3 font-medium text-muted-foreground">Faculty</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Subject</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Exam Type</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Due Date</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(a => (
                <tr key={a.id} className="border-b last:border-0">
                  <td className="p-3 font-medium">{users.find(u => u.id === a.facultyId)?.name}</td>
                  <td className="p-3 text-muted-foreground">{a.subject}</td>
                  <td className="p-3 text-muted-foreground">{a.examType}</td>
                  <td className="p-3 text-muted-foreground">{a.dueDate}</td>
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
