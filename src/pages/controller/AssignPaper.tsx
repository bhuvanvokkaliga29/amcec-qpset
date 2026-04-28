import { useMemo, useState, useEffect } from 'react';
import { users } from '@/data/mockData';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Upload, FileText, CheckCircle2, CalendarDays } from 'lucide-react';
import controllerPhoto from '@/assets/controller-photo.jpg';
import { AssessmentBadge, generateAssessmentId } from '@/components/AssessmentBadge';

const hods = users.filter(u => u.role === 'hod');

const EXAM_TYPES = [
  '1st Internal Assessment (40 Marks)',
  '2nd Internal Assessment (40 Marks)',
  '3rd Internal Assessment (40 Marks)',
  'CIE Test (20 Marks)',
  'End Semester Exam (100 Marks)',
];

export default function AssignPaper() {
  const [selectedHod, setSelectedHod] = useState<number | null>(null);
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [examType, setExamType] = useState('');
  const [semester, setSemester] = useState('');
  const [scheme, setScheme] = useState('');
  const [startDate, setStartDate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [instructions, setInstructions] = useState('');
  const [syllabusFile, setSyllabusFile] = useState('');
  const [prevPaperFile, setPrevPaperFile] = useState('');
  const [timetableFile, setTimetableFile] = useState('');
  const [assessmentId, setAssessmentId] = useState('');
  const { addAssignment, addNotification, courses, assignments } = useApp();
  const { toast } = useToast();

  const selected = hods.find(h => h.id === selectedHod);
  const hodCourses = courses.filter(c => c.hodId === selectedHod);

  const nextSeq = useMemo(() => assignments.length + 1, [assignments.length]);

  // Auto-generate ID whenever exam type / semester / startDate changes
  useEffect(() => {
    if (examType && semester && startDate) {
      setAssessmentId(generateAssessmentId(examType, semester, startDate, nextSeq));
    }
  }, [examType, semester, startDate, nextSeq]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const id = assessmentId || generateAssessmentId(examType, semester, startDate, nextSeq);
    addAssignment({
      id,
      description,
      facultyId: 0,
      hodId: selected.id,
      subject,
      subjectCode,
      examType,
      semester,
      scheme,
      startDate,
      dueDate,
      status: 'Pending',
      assignedDate: new Date().toISOString().split('T')[0],
      instructions,
      syllabusFileName: syllabusFile || undefined,
      prevPaperFileName: prevPaperFile || undefined,
      timetableFileName: timetableFile || undefined,
      assignedBy: 'Dr. Nandishwar',
      assignedByRole: 'controller',
    });
    addNotification({
      userId: selected.id,
      message: `Controller assigned paper [${id}]: ${subject} (${examType}) — Due: ${dueDate}`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'info',
      assessmentId: id,
      kind: 'assignment',
      fromName: 'Dr. Nandishwar',
    });
    toast({ title: 'Assignment Sent!', description: `${id} → ${selected.name}` });
    setSelectedHod(null);
    setDescription(''); setSubject(''); setSubjectCode(''); setExamType(''); setSemester(''); setScheme('');
    setStartDate(''); setDueDate(''); setInstructions(''); setSyllabusFile(''); setPrevPaperFile(''); setTimetableFile(''); setAssessmentId('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Assign Exam to HOD</h1>
        <p className="text-sm text-muted-foreground mt-1">Create a new exam assignment with a unique Assessment ID</p>
      </div>

      {!selectedHod ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {hods.map(h => {
            const setterCount = users.filter(u => u.role === 'qpsetter' && u.hodId === h.id).length;
            const courseCount = courses.filter(c => c.hodId === h.id).length;
            return (
              <button
                key={h.id}
                onClick={() => setSelectedHod(h.id)}
                className="bg-card border rounded-xl p-5 text-left hover:border-accent hover:shadow-lg transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary font-bold text-sm">
                    {h.name.split(' ').slice(-1)[0][0]}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-accent transition-colors text-sm">{h.name}</p>
                    <p className="text-[10px] text-muted-foreground">{h.title}</p>
                  </div>
                </div>
                <p className="text-sm text-accent font-medium">{h.dept}</p>
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                  <span>{setterCount} QP Setters • {courseCount} Courses</span>
                  <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">Select →</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="max-w-3xl">
          <button onClick={() => setSelectedHod(null)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to HOD list
          </button>

          <div className="bg-card border rounded-xl overflow-hidden">
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-5 border-b">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {selected?.name.split(' ').slice(-1)[0][0]}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{selected?.name}</p>
                    <p className="text-sm text-muted-foreground">{selected?.dept} • {selected?.title}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-right">
                  <div>
                    <p className="text-[10px] text-muted-foreground">Assigned by</p>
                    <p className="text-xs font-medium text-foreground">Dr. Nandishwar</p>
                  </div>
                  <img src={controllerPhoto} alt="Controller" className="h-9 w-9 rounded-lg object-cover" />
                </div>
              </div>

              {assessmentId && (
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Assessment ID:</span>
                  <AssessmentBadge id={assessmentId} size="md" />
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <Label className="text-xs">Assessment Exam ID</Label>
                <Input value={assessmentId} onChange={e => setAssessmentId(e.target.value)} placeholder="Auto-generated when you fill exam type, semester & start date" className="mt-1 font-mono text-sm" />
              </div>

              <div>
                <Label className="text-xs">Description</Label>
                <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g., 1st Internal Assessment for 6th Sem CSE AI&ML" className="mt-1" rows={2} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs">Subject</Label>
                  <Select value={subject} onValueChange={(v) => {
                    setSubject(v);
                    const c = hodCourses.find(c => c.courseName === v);
                    if (c) setSubjectCode(c.courseCode);
                  }}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select subject" /></SelectTrigger>
                    <SelectContent>
                      {hodCourses.map(c => (
                        <SelectItem key={c.id} value={c.courseName}>{c.courseName} ({c.courseCode})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Course Code</Label>
                  <Input value={subjectCode} onChange={e => setSubjectCode(e.target.value)} className="mt-1" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs">Exam Type</Label>
                  <Select value={examType} onValueChange={setExamType}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select exam type" /></SelectTrigger>
                    <SelectContent>
                      {EXAM_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label className="text-xs">Scheme Year</Label>
                  <Select value={scheme} onValueChange={setScheme}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2021 Scheme">2021 Scheme</SelectItem>
                      <SelectItem value="2022 Scheme">2022 Scheme</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs flex items-center gap-1"><CalendarDays className="h-3 w-3" /> Start Date</Label>
                  <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="mt-1" required />
                </div>
                <div>
                  <Label className="text-xs flex items-center gap-1"><CalendarDays className="h-3 w-3" /> End / Due Date</Label>
                  <Input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="mt-1" required />
                </div>
              </div>

              <div>
                <Label className="text-xs">Instructions</Label>
                <Textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Add instructions..." className="mt-1" rows={2} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Syllabus (PDF)</Label>
                  <Input type="file" accept=".pdf" onChange={e => setSyllabusFile(e.target.files?.[0]?.name || '')} className="mt-1" />
                  {syllabusFile && <p className="text-xs text-success mt-1 flex items-center gap-1"><FileText className="h-3 w-3" /> {syllabusFile}</p>}
                </div>
                <div>
                  <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Previous Paper (PDF)</Label>
                  <Input type="file" accept=".pdf" onChange={e => setPrevPaperFile(e.target.files?.[0]?.name || '')} className="mt-1" />
                  {prevPaperFile && <p className="text-xs text-success mt-1 flex items-center gap-1"><FileText className="h-3 w-3" /> {prevPaperFile}</p>}
                </div>
                <div>
                  <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Approved Timetable</Label>
                  <Input type="file" accept=".pdf,image/*" onChange={e => setTimetableFile(e.target.files?.[0]?.name || '')} className="mt-1" />
                  {timetableFile && <p className="text-xs text-success mt-1 flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> {timetableFile}</p>}
                </div>
              </div>

              <Button type="submit" className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" disabled={!subject || !examType || !semester || !scheme || !startDate || !dueDate}>
                <CheckCircle2 className="h-4 w-4 mr-2" /> Assign to HOD {assessmentId && `· ${assessmentId}`}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
