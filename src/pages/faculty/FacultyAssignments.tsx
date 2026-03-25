import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { StatusBadge } from '@/components/StatusBadge';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function FacultyAssignments() {
  const { currentUser } = useAuth();
  const { getAssignmentsForFaculty } = useApp();
  const navigate = useNavigate();

  if (!currentUser) return null;
  const assignments = getAssignmentsForFaculty(currentUser.id);

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-foreground mb-6">My Assignments</h1>

      <div className="bg-card border rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-secondary/50">
              <th className="text-left p-3 font-medium text-muted-foreground">Subject</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Exam Type</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Due Date</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map(a => (
              <tr key={a.id} className="border-b last:border-0 hover:bg-secondary/30 transition-colors">
                <td className="p-3 font-medium">{a.subject}</td>
                <td className="p-3 text-muted-foreground">{a.examType}</td>
                <td className="p-3 text-muted-foreground">{a.dueDate}</td>
                <td className="p-3"><StatusBadge status={a.status} /></td>
                <td className="p-3">
                  <Button size="sm" variant="outline" className="text-xs" onClick={() => navigate('/faculty/create-paper')}>
                    {a.status === 'Pending' || a.status === 'Revision Required' ? 'Set Paper' : 'View'}
                  </Button>
                </td>
              </tr>
            ))}
            {assignments.length === 0 && (
              <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">No assignments found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
