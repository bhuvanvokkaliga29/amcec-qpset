import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { StatusBadge } from '@/components/StatusBadge';
import { AssessmentBadge, getDueDateColor, getDueDateLabel } from '@/components/AssessmentBadge';
import { SuggestionBox } from '@/components/SuggestionBox';
import { Button } from '@/components/ui/button';
import { Eye, MessageSquare, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function HodMyDepartment() {
  const { currentUser } = useAuth();
  const { assignments, addNotification, addSuggestion } = useApp();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [openSuggestion, setOpenSuggestion] = useState<string | null>(null);

  if (!currentUser) return null;
  const deptAssignments = assignments.filter(a => a.hodId === currentUser.id);

  const grouped = {
    Pending: deptAssignments.filter(a => a.status === 'Pending'),
    Submitted: deptAssignments.filter(a => a.status === 'Submitted'),
    'Revision Required': deptAssignments.filter(a => a.status === 'Revision Required'),
    Approved: deptAssignments.filter(a => a.status === 'Approved'),
  } as const;

  const handlePost = (assessmentId: string, facultyId: number, facultyName: string, msg: string) => {
    addSuggestion(assessmentId, currentUser.name, 'hod', msg);
    addNotification({
      userId: facultyId,
      message: msg,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'warning',
      assessmentId,
      kind: 'suggestion',
      fromName: `${currentUser.name} (HOD)`,
    });
    toast({ title: 'Suggestion sent', description: `Sent to ${facultyName} for ${assessmentId}` });
    setOpenSuggestion(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">My Department Assignments</h1>
        <p className="text-sm text-muted-foreground mt-1">Read-only monitoring view of all ongoing exam assignments — {deptAssignments.length} total</p>
      </div>

      {Object.entries(grouped).map(([label, list]) => (
        <section key={label}>
          <div className="flex items-center gap-2 mb-3">
            <h2 className="font-serif text-base font-semibold text-foreground">{label}</h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{list.length}</span>
          </div>
          {list.length === 0 ? (
            <p className="text-xs text-muted-foreground italic mb-4">None</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {list.map(a => {
                const setter = users.find(u => u.id === a.facultyId);
                const dueColor = getDueDateColor(a.dueDate);
                return (
                  <div key={a.id} className="bg-card border rounded-xl p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <AssessmentBadge id={a.id} />
                      <StatusBadge status={a.status} />
                    </div>
                    <p className="font-semibold text-sm text-foreground">{a.subject} <span className="text-muted-foreground font-normal">· {a.subjectCode}</span></p>
                    <p className="text-xs text-muted-foreground mt-0.5">{a.examType} • {a.semester}</p>
                    <div className="flex items-center justify-between mt-3 text-xs">
                      <span>Setter: <span className="font-medium text-foreground">{setter?.name || 'Unassigned'}</span></span>
                      <span style={{ color: dueColor, fontWeight: 600 }}>{getDueDateLabel(a.dueDate)}</span>
                    </div>
                    {a.timetableFileName && (
                      <p className="text-[10px] text-success flex items-center gap-1 mt-2"><Calendar className="h-3 w-3" /> {a.timetableFileName}</p>
                    )}
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => navigate('/hod/preview-paper')}>
                        <Eye className="h-3 w-3 mr-1" /> Preview
                      </Button>
                      <Button
                        size="sm"
                        className="text-xs h-8 bg-accent hover:bg-accent/90 text-accent-foreground"
                        onClick={() => setOpenSuggestion(openSuggestion === a.id ? null : a.id)}
                      >
                        <MessageSquare className="h-3 w-3 mr-1" /> Suggestion / Revision
                      </Button>
                    </div>
                    {openSuggestion === a.id && (
                      <SuggestionBox
                        toName={setter?.name || 'Faculty'}
                        onCancel={() => setOpenSuggestion(null)}
                        onPost={(msg) => handlePost(a.id, a.facultyId, setter?.name || 'Faculty', msg)}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
