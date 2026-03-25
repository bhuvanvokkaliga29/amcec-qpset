import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { StatusBadge } from '@/components/StatusBadge';
import { useNavigate } from 'react-router-dom';
import { Clock, FileText, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FacultyDashboard() {
  const { currentUser } = useAuth();
  const { getAssignmentsForFaculty } = useApp();
  const navigate = useNavigate();

  if (!currentUser) return null;
  const myAssignments = getAssignmentsForFaculty(currentUser.id);

  const getDaysLeft = (dueDate: string) => {
    const diff = Math.ceil((new Date(dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <div>
      {/* Welcome banner */}
      <div className="bg-primary rounded-lg p-6 mb-6">
        <h1 className="font-serif text-2xl font-bold text-primary-foreground">Welcome, {currentUser.name}</h1>
        <p className="text-primary-foreground/70 mt-1">{currentUser.subject} • CSE (AI & ML) Department</p>
      </div>

      <h2 className="font-serif text-lg font-semibold mb-4">Your Assignments</h2>

      {myAssignments.length === 0 ? (
        <div className="bg-card border rounded-lg p-8 text-center">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No assignments yet. Check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myAssignments.map(a => {
            const daysLeft = getDaysLeft(a.dueDate);
            return (
              <div key={a.id} className="bg-card border rounded-lg p-5 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-foreground">{a.subject}</h3>
                  <StatusBadge status={a.status} />
                </div>
                <p className="text-sm text-muted-foreground mb-2">{a.examType}</p>
                <div className="flex items-center gap-2 text-sm mb-3">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className={daysLeft <= 3 ? 'text-destructive font-medium' : 'text-muted-foreground'}>
                    {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
                  </span>
                  <span className="text-muted-foreground">• Due: {a.dueDate}</span>
                </div>

                {a.revisionComment && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded p-2 mb-3">
                    <div className="flex items-center gap-1 mb-1">
                      <AlertTriangle className="h-3 w-3 text-destructive" />
                      <span className="text-xs font-medium text-destructive">Revision Required</span>
                    </div>
                    <p className="text-xs text-foreground">{a.revisionComment}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="text-xs">View Syllabus</Button>
                  <Button size="sm" className="text-xs bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => navigate('/faculty/create-paper')}>
                    {a.status === 'Revision Required' ? 'Revise Paper' : 'Start Setting Paper'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
