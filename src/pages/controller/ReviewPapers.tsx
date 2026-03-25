import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { users, sampleModules } from '@/data/mockData';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, RotateCcw } from 'lucide-react';

export default function ReviewPapers() {
  const { assignments, updateAssignment, addNotification } = useApp();
  const { toast } = useToast();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [showRevisionBox, setShowRevisionBox] = useState(false);

  const submitted = assignments.filter(a => a.status === 'Submitted' || a.status === 'Revision Required');
  const selected = assignments.find(a => a.id === selectedId);
  const faculty = selected ? users.find(u => u.id === selected.facultyId) : null;

  const handleApprove = (id: number) => {
    updateAssignment(id, { status: 'Approved' });
    const a = assignments.find(x => x.id === id)!;
    addNotification({ userId: a.facultyId, message: `Your ${a.subject} paper has been approved!`, date: new Date().toISOString().split('T')[0], read: false });
    toast({ title: 'Paper Approved', description: `${a.subject} paper approved successfully.` });
    setSelectedId(null);
  };

  const handleRevision = (id: number) => {
    if (!comment.trim()) return;
    updateAssignment(id, { status: 'Revision Required', revisionComment: comment });
    const a = assignments.find(x => x.id === id)!;
    addNotification({ userId: a.facultyId, message: `Controller requested revision on your ${a.subject} paper: ${comment}`, date: new Date().toISOString().split('T')[0], read: false });
    toast({ title: 'Revision Requested', description: `Revision request sent for ${a.subject}.` });
    setComment('');
    setShowRevisionBox(false);
    setSelectedId(null);
  };

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-foreground mb-6">Review & Approve Papers</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Paper list */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Submitted Papers</h3>
          {submitted.length === 0 ? (
            <p className="text-sm text-muted-foreground">No papers to review.</p>
          ) : (
            submitted.map(a => (
              <button
                key={a.id}
                onClick={() => { setSelectedId(a.id); setShowRevisionBox(false); setComment(''); }}
                className={`w-full text-left bg-card border rounded-lg p-4 hover:border-accent transition-all ${selectedId === a.id ? 'border-accent shadow-md' : ''}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <p className="font-medium text-sm">{a.subject}</p>
                  <StatusBadge status={a.status} />
                </div>
                <p className="text-xs text-muted-foreground">{users.find(u => u.id === a.facultyId)?.name} • {a.examType}</p>
              </button>
            ))
          )}
        </div>

        {/* Preview panel */}
        <div className="lg:col-span-2">
          {selected && faculty ? (
            <div className="bg-card border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold">{selected.subject}</h3>
                  <p className="text-sm text-muted-foreground">{faculty.name} • {selected.examType}</p>
                </div>
                <StatusBadge status={selected.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                <div><span className="text-muted-foreground">Semester:</span> <span className="font-medium">{selected.semester}</span></div>
                <div><span className="text-muted-foreground">Scheme:</span> <span className="font-medium">{selected.scheme}</span></div>
                <div><span className="text-muted-foreground">Assigned:</span> <span className="font-medium">{selected.assignedDate}</span></div>
                <div><span className="text-muted-foreground">Due:</span> <span className="font-medium">{selected.dueDate}</span></div>
              </div>

              {/* Sample paper preview */}
              <div className="border rounded-lg p-4 mb-4 bg-secondary/30 max-h-64 overflow-y-auto">
                <p className="text-center text-xs text-muted-foreground mb-2 font-serif">AMC Engineering College, Bengaluru</p>
                {sampleModules.slice(0, 2).map(m => (
                  <div key={m.id} className="mb-3">
                    <p className="text-xs font-bold mb-1">MODULE {m.id} — {m.title}</p>
                    <p className="text-xs">Q.{m.id * 2 - 1}a) {m.questions.q1a.text} [{m.questions.q1a.marks}M]</p>
                    <p className="text-xs">Q.{m.id * 2 - 1}b) {m.questions.q1b.text} [{m.questions.q1b.marks}M]</p>
                  </div>
                ))}
              </div>

              {selected.revisionComment && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 mb-4">
                  <p className="text-xs font-medium text-destructive">Previous Revision Comment:</p>
                  <p className="text-sm text-foreground mt-1">{selected.revisionComment}</p>
                </div>
              )}

              <div className="flex gap-3">
                <Button onClick={() => handleApprove(selected.id)} className="bg-success hover:bg-success/90 text-success-foreground">
                  <CheckCircle className="h-4 w-4 mr-1" /> Approve
                </Button>
                <Button variant="outline" onClick={() => setShowRevisionBox(!showRevisionBox)} className="border-destructive text-destructive hover:bg-destructive/10">
                  <RotateCcw className="h-4 w-4 mr-1" /> Request Revision
                </Button>
              </div>

              {showRevisionBox && (
                <div className="mt-4 space-y-2">
                  <Textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Enter revision feedback..." rows={3} />
                  <Button onClick={() => handleRevision(selected.id)} className="bg-destructive hover:bg-destructive/90 text-destructive-foreground" disabled={!comment.trim()}>
                    Send Revision Request
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-card border rounded-lg p-12 text-center">
              <p className="text-muted-foreground">Select a paper from the left to review</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
