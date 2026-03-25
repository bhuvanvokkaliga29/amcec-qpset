import { users } from '@/data/mockData';
import { useApp } from '@/contexts/AppContext';
import { StatusBadge } from '@/components/StatusBadge';

const faculty = users.filter(u => u.role === 'faculty');

export default function ManageFaculty() {
  const { assignments } = useApp();

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-foreground mb-6">Manage Faculty</h1>
      <div className="bg-card border rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-secondary/50">
              <th className="text-left p-3 font-medium text-muted-foreground">Faculty</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Subject</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Code</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Department</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Assignments</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map(f => {
              const fAssignments = assignments.filter(a => a.facultyId === f.id);
              return (
                <tr key={f.id} className="border-b last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                        {f.name.split(' ').slice(-1)[0][0]}
                      </div>
                      <span className="font-medium">{f.name}</span>
                    </div>
                  </td>
                  <td className="p-3 text-muted-foreground">{f.subject}</td>
                  <td className="p-3 text-muted-foreground">{f.subjectCode}</td>
                  <td className="p-3 text-muted-foreground">CSE (AI & ML)</td>
                  <td className="p-3">
                    <div className="flex gap-1 flex-wrap">
                      {fAssignments.length > 0 ? fAssignments.map(a => (
                        <StatusBadge key={a.id} status={a.status} />
                      )) : <span className="text-xs text-muted-foreground">No assignments</span>}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
