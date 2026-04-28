import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Plus, ArrowLeft, Upload, FileText, CheckCircle2 } from 'lucide-react';
import controllerPhoto from '@/assets/controller-photo.jpg';

export default function HodAssignments() {
  const { currentUser } = useAuth();
  const { assignments, courses, addAssignment, addNotification } = useApp();
  const { toast } = useToast();
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [selectedSetter, setSelectedSetter] = useState<number | null>(null);
  const [subject, setSubject] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [examType, setExamType] = useState('');
  const [semester, setSemester] = useState('');
  const [scheme, setScheme] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [instructions, setInstructions] = useState('');
  const [syllabusFile, setSyllabusFile] = useState('');

  if (!currentUser) return null;

  const receivedFromController = assignments.filter(a => a.hodId === currentUser.id && a.assignedByRole === 'controller');
  const assignedToSetters = assignments.filter(a => a.hodId === currentUser.id && a.assignedByRole === 'hod');
  const mySetters = users.filter(u => u.role === 'qpsetter' && u.hodId === currentUser.id);
  const myCourses = courses.filter(c => c.hodId === currentUser.id);

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSetter) return;
    const setter = mySetters.find(s => s.id === selectedSetter);
    const semNum = semester.match(/\d+/)?.[0] || 'X';
    const dt = new Date();
    const month = dt.toLocaleString('en-US', { month: 'short' });
    const year = dt.getFullYear();
    const seq = String(assignments.length + 1).padStart(3, '0');
    const examTag = examType.includes('Internal') ? 'IA' : examType.includes('CIE') ? 'CIE' : 'SRK';
    const id = `${examTag}_${semNum}Sem_${month}${year}_${seq}`;
    addAssignment({
      id,
      facultyId: selectedSetter,
      hodId: currentUser.id,
      subject, subjectCode, examType, semester, scheme, dueDate,
      status: 'Pending',
      assignedDate: new Date().toISOString().split('T')[0],
      instructions,
      syllabusFileName: syllabusFile || undefined,
      assignedBy: currentUser.name,
      assignedByRole: 'hod',
    });
    addNotification({
      userId: selectedSetter,
      message: `New assignment from HOD [${id}]: ${subject} — ${examType} — Due: ${dueDate}`,
      date: new Date().toISOString().split('T')[0],
      read: false, type: 'info', assessmentId: id, kind: 'assignment', fromName: currentUser.name,
    });
    toast({ title: 'Assignment Sent!', description: `${id} → ${setter?.name}` });
    setShowAssignForm(false);
    setSelectedSetter(null); setSubject(''); setSubjectCode(''); setExamType(''); setSemester(''); setScheme(''); setDueDate(''); setInstructions(''); setSyllabusFile('');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">My Assignments</h1>
          <p className="text-sm text-muted-foreground mt-1">Received from Controller & assigned to QP Setters</p>
        </div>
        <Button onClick={() => setShowAssignForm(!showAssignForm)} className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Plus className="h-4 w-4 mr-1" /> Assign to QP Setter
        </Button>
      </div>

      {showAssignForm && (
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-serif text-base font-semibold mb-4">Assign Paper to QP Setter</h3>
          <form onSubmit={handleAssign} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs">QP Setter</Label>
                <Select value={selectedSetter ? String(selectedSetter) : ''} onValueChange={v => setSelectedSetter(Number(v))}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select QP Setter" /></SelectTrigger>
                  <SelectContent>
                    {mySetters.map(s => <SelectItem key={s.id} value={String(s.id)}>{s.name} — {s.subject}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Subject</Label>
                <Select value={subject} onValueChange={v => { setSubject(v); const c = myCourses.find(c => c.courseName === v); if (c) setSubjectCode(c.courseCode); }}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {myCourses.map(c => <SelectItem key={c.id} value={c.courseName}>{c.courseName}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <Label className="text-xs">Exam Type</Label>
                <Select value={examType} onValueChange={setExamType}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Internal Assessment (40 Marks)">Internal (40M)</SelectItem>
                    <SelectItem value="End Semester Exam (100 Marks)">End Sem (100M)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Semester</Label>
                <Select value={semester} onValueChange={setSemester}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {[1,2,3,4,5,6,7,8].map(s => (
                      <SelectItem key={s} value={`${s}${['st','nd','rd'][s-1]||'th'} Semester`}>{s}{['st','nd','rd'][s-1]||'th'} Sem</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Due Date</Label>
                <Input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="mt-1" required />
              </div>
            </div>
            <div>
              <Label className="text-xs">Instructions</Label>
              <Textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Instructions..." className="mt-1" rows={2} />
            </div>
            <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground" disabled={!selectedSetter || !subject || !examType || !dueDate}>
              <CheckCircle2 className="h-4 w-4 mr-2" /> Assign & Notify
            </Button>
          </form>
        </div>
      )}

      {/* Received from Controller */}
      <div>
        <h2 className="font-serif text-lg font-semibold mb-3">Received from Controller</h2>
        {receivedFromController.length === 0 ? (
          <div className="bg-card border rounded-xl p-6 text-center text-sm text-muted-foreground">No assignments from controller yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {receivedFromController.map(a => (
              <div key={a.id} className="bg-card border rounded-xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-sm">{a.subject}</h3>
                  <StatusBadge status={a.status} />
                </div>
                <p className="text-xs text-muted-foreground mb-2">{a.examType} • {a.semester}</p>
                <div className="flex items-center gap-2 bg-secondary/30 rounded-lg p-2 mb-2">
                  <img src={controllerPhoto} alt="" className="h-6 w-6 rounded-md object-cover" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">Assigned by</p>
                    <p className="text-xs font-medium">{a.assignedBy}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Due: {a.dueDate}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Assigned to QP Setters */}
      <div>
        <h2 className="font-serif text-lg font-semibold mb-3">Assigned to QP Setters</h2>
        <div className="bg-card border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-secondary/30">
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">QP Setter</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Subject</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Exam Type</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Due</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignedToSetters.map(a => {
                const setter = users.find(u => u.id === a.facultyId);
                return (
                  <tr key={a.id} className="border-b last:border-0 hover:bg-secondary/20">
                    <td className="p-3 text-xs font-medium">{setter?.name || 'Unknown'}</td>
                    <td className="p-3 text-xs text-muted-foreground">{a.subject}</td>
                    <td className="p-3 text-xs text-muted-foreground">{a.examType}</td>
                    <td className="p-3 text-xs text-muted-foreground">{a.dueDate}</td>
                    <td className="p-3"><StatusBadge status={a.status} /></td>
                  </tr>
                );
              })}
              {assignedToSetters.length === 0 && (
                <tr><td colSpan={5} className="p-6 text-center text-muted-foreground text-sm">No papers assigned to setters yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
