import { useState } from 'react';
import { users } from '@/data/mockData';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { User as UserIcon, ArrowLeft } from 'lucide-react';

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
    });
    addNotification({
      userId: selected.id,
      message: `New assignment: ${selected.subject} — ${examType} — Due: ${dueDate}`,
      date: new Date().toISOString().split('T')[0],
      read: false,
    });
    toast({ title: 'Assignment Sent!', description: `Assignment sent to ${selected.name} successfully!` });
    setSelectedFaculty(null);
    setExamType(''); setSemester(''); setScheme(''); setDueDate(''); setInstructions('');
  };

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-foreground mb-6">Assign Question Paper</h1>

      {!selectedFaculty ? (
        <>
          <p className="text-muted-foreground mb-4">Select a faculty member to assign a question paper:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {faculty.map(f => (
              <button
                key={f.id}
                onClick={() => setSelectedFaculty(f.id)}
                className="bg-card border rounded-lg p-5 text-left hover:border-accent hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {f.name.split(' ').slice(-1)[0][0]}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-accent transition-colors">{f.name}</p>
                    <p className="text-xs text-muted-foreground">CSE (AI & ML)</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{f.subject}</p>
                <p className="text-xs text-muted-foreground mt-1">Code: {f.subjectCode}</p>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="max-w-2xl">
          <button onClick={() => setSelectedFaculty(null)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" /> Back to faculty list
          </button>

          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                {selected?.name.split(' ').slice(-1)[0][0]}
              </div>
              <div>
                <p className="font-semibold">{selected?.name}</p>
                <p className="text-sm text-muted-foreground">{selected?.subject}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Subject Name</Label>
                  <Input value={selected?.subject || ''} disabled className="mt-1" />
                </div>
                <div>
                  <Label>Subject Code</Label>
                  <Input value={selected?.subjectCode || ''} disabled className="mt-1" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Exam Type</Label>
                  <Select value={examType} onValueChange={setExamType}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select exam type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Internal Assessment (40 Marks)">Internal Assessment (40 Marks)</SelectItem>
                      <SelectItem value="End Semester Exam (100 Marks)">End Semester Exam (100 Marks)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Semester</Label>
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
                  <Label>Scheme Year</Label>
                  <Select value={scheme} onValueChange={setScheme}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select scheme" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2021 Scheme">2021 Scheme</SelectItem>
                      <SelectItem value="2022 Scheme">2022 Scheme</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Due Date</Label>
                  <Input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="mt-1" required />
                </div>
              </div>

              <div>
                <Label>Instructions to Faculty</Label>
                <Textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Add specific instructions..." className="mt-1" rows={3} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Attach Syllabus (PDF)</Label>
                  <Input type="file" accept=".pdf" onChange={e => setSyllabusFile(e.target.files?.[0]?.name || '')} className="mt-1" />
                  {syllabusFile && <p className="text-xs text-muted-foreground mt-1">📎 {syllabusFile}</p>}
                </div>
                <div>
                  <Label>Previous Year Paper (PDF)</Label>
                  <Input type="file" accept=".pdf" onChange={e => setPrevPaperFile(e.target.files?.[0]?.name || '')} className="mt-1" />
                  {prevPaperFile && <p className="text-xs text-muted-foreground mt-1">📎 {prevPaperFile}</p>}
                </div>
              </div>

              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" disabled={!examType || !semester || !scheme || !dueDate}>
                Assign & Notify Faculty
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
