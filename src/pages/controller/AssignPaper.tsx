import { useState } from 'react';
import { users } from '@/data/mockData';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Upload, FileText, CheckCircle2 } from 'lucide-react';
import controllerPhoto from '@/assets/controller-photo.jpg';

const faculty = users.filter(u => u.role === 'faculty');

export default function AssignPaper() {
  const [selectedFaculty, setSelectedFaculty] = useState<number | null>(null);
  const [examType, setExamType] = useState('');
  const [semester, setSemester] = useState('');
  const [scheme, setScheme] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [instructions, setInstructions] = useState('');
  const [syllabusFile, setSyllabusFile] = useState<string>('');
  const [prevPaperFile, setPrevPaperFile] = useState<string>('');
  const { addAssignment, addNotification } = useApp();
  const { toast } = useToast();

  const selected = faculty.find(f => f.id === selectedFaculty);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    addAssignment({
      facultyId: selected.id,
      subject: selected.subject!,
      subjectCode: selected.subjectCode!,
      examType,
      semester,
      scheme,
      dueDate,
      status: 'Pending',
      assignedDate: new Date().toISOString().split('T')[0],
      instructions,
      syllabusFileName: syllabusFile || undefined,
      prevPaperFileName: prevPaperFile || undefined,
      assignedBy: 'Dr. Nandeeswar S B',
    });
    addNotification({
      userId: selected.id,
      message: `New assignment: ${selected.subject} — ${examType} — Due: ${dueDate}`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'info',
    });
    toast({ title: 'Assignment Sent!', description: `Assignment sent to ${selected.name} successfully!` });
    setSelectedFaculty(null);
    setExamType(''); setSemester(''); setScheme(''); setDueDate(''); setInstructions('');
    setSyllabusFile(''); setPrevPaperFile('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Assign Question Paper</h1>
        <p className="text-sm text-muted-foreground mt-1">Select a faculty member and configure the paper assignment</p>
      </div>

      {!selectedFaculty ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {faculty.map(f => {
            const initials = f.name.replace('Prof. ', '').split(' ').map(n => n[0]).join('');
            return (
              <button
                key={f.id}
                onClick={() => setSelectedFaculty(f.id)}
                className="bg-card border rounded-xl p-5 text-left hover:border-accent hover:shadow-lg transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary font-bold text-sm">
                    {initials}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-accent transition-colors text-sm">{f.name}</p>
                    <p className="text-[10px] text-muted-foreground">CSE (AI & ML)</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{f.subject}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-muted-foreground">Code: {f.subjectCode}</p>
                  <span className="text-xs text-accent opacity-0 group-hover:opacity-100 transition-opacity">Select →</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="max-w-2xl">
          <button onClick={() => setSelectedFaculty(null)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to faculty list
          </button>

          <div className="bg-card border rounded-xl overflow-hidden">
            {/* Header with faculty + controller info */}
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-5 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {selected?.name.split(' ').slice(-1)[0][0]}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{selected?.name}</p>
                    <p className="text-sm text-muted-foreground">{selected?.subject}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-right">
                  <div>
                    <p className="text-[10px] text-muted-foreground">Assigned by</p>
                    <p className="text-xs font-medium text-foreground">Dr. Nandeeswar S B</p>
                  </div>
                  <img src={controllerPhoto} alt="Controller" className="h-9 w-9 rounded-lg object-cover" />
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs">Subject Name</Label>
                  <Input value={selected?.subject || ''} disabled className="mt-1 bg-secondary/30" />
                </div>
                <div>
                  <Label className="text-xs">Subject Code</Label>
                  <Input value={selected?.subjectCode || ''} disabled className="mt-1 bg-secondary/30" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs">Exam Type</Label>
                  <Select value={examType} onValueChange={setExamType}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select exam type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Internal Assessment (40 Marks)">Internal Assessment (40 Marks)</SelectItem>
                      <SelectItem value="End Semester Exam (100 Marks)">End Semester Exam (100 Marks)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Semester</Label>
                  <Select value={semester} onValueChange={setSemester}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select semester" /></SelectTrigger>
                    <SelectContent>
                      {[1,2,3,4,5,6,7,8].map(s => (
                        <SelectItem key={s} value={`${s}${['st','nd','rd'][s-1]||'th'} Semester`}>{s}{['st','nd','rd'][s-1]||'th'} Semester</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs">Scheme Year</Label>
                  <Select value={scheme} onValueChange={setScheme}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select scheme" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2021 Scheme">2021 Scheme</SelectItem>
                      <SelectItem value="2022 Scheme">2022 Scheme</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Due Date</Label>
                  <Input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="mt-1" required />
                </div>
              </div>

              <div>
                <Label className="text-xs">Instructions to Faculty</Label>
                <Textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Add specific instructions for paper setting..." className="mt-1" rows={3} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Attach Syllabus (PDF)</Label>
                  <Input type="file" accept=".pdf" onChange={e => setSyllabusFile(e.target.files?.[0]?.name || '')} className="mt-1" />
                  {syllabusFile && <p className="text-xs text-success mt-1 flex items-center gap-1"><FileText className="h-3 w-3" /> {syllabusFile}</p>}
                </div>
                <div>
                  <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Previous Year Paper (PDF)</Label>
                  <Input type="file" accept=".pdf" onChange={e => setPrevPaperFile(e.target.files?.[0]?.name || '')} className="mt-1" />
                  {prevPaperFile && <p className="text-xs text-success mt-1 flex items-center gap-1"><FileText className="h-3 w-3" /> {prevPaperFile}</p>}
                </div>
              </div>

              <Button type="submit" className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" disabled={!examType || !semester || !scheme || !dueDate}>
                <CheckCircle2 className="h-4 w-4 mr-2" /> Assign & Notify Faculty
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
