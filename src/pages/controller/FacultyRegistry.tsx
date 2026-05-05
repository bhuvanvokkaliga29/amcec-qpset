import { useMemo, useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';
import { AssessmentBadge, generateAssessmentId } from '@/components/AssessmentBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { Building2, GraduationCap, KeyRound, Plus, Send, Copy, Upload, FileText, CheckCircle2, ClipboardList, User as UserIcon } from 'lucide-react';

const EXAM_TYPES = [
  '1st Internal Assessment (40 Marks)',
  '2nd Internal Assessment (40 Marks)',
  '3rd Internal Assessment (40 Marks)',
  'CIE Test (20 Marks)',
  'End Semester Exam (100 Marks)',
];

function genUsername(name: string, affiliation: 'internal' | 'external') {
  const base = name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 10) || 'faculty';
  return affiliation === 'external' ? `ext_${base}` : base;
}
function genPassword() {
  return 'qpset@' + Math.floor(1000 + Math.random() * 9000);
}

export default function FacultyRegistry() {
  const { allUsers, addUser, addAssignment, addNotification, assignments } = useApp();
  const { toast } = useToast();
  const [tab, setTab] = useState<'internal' | 'external'>('internal');

  const faculty = useMemo(() => allUsers.filter(u => u.role === 'qpsetter'), [allUsers]);
  const list = faculty.filter(f => (f.affiliation || 'internal') === tab);

  // Register dialog
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [subject, setSubject] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [qualification, setQualification] = useState('');
  const [credentials, setCredentials] = useState<{ username: string; password: string; name: string } | null>(null);

  const handleRegister = () => {
    if (!name) return;
    const username = genUsername(name, tab);
    const password = genPassword();
    const u = addUser({
      username, password, role: 'qpsetter',
      name, email, phone, subject, subjectCode, qualification,
      affiliation: tab,
      college: tab === 'external' ? (college || 'External College') : 'AMC Engineering College',
      hodId: 8,
      registeredBy: 'Dr. Nandishwar',
      registeredOn: new Date().toISOString().split('T')[0],
      designation: tab === 'external' ? 'Visiting Paper Setter' : 'Assistant Professor',
    });
    setCredentials({ username: u.username, password: u.password, name: u.name });
    setName(''); setEmail(''); setPhone(''); setCollege(''); setSubject(''); setSubjectCode(''); setQualification('');
    toast({ title: 'Faculty registered', description: `${u.name} added with login ID ${u.username}` });
  };

  // Assign Paper dialog (with full details: scheme, syllabus, timetable, due date, ID)
  const [assignFor, setAssignFor] = useState<number | null>(null);
  const [aDescription, setADescription] = useState('');
  const [aExamType, setAExamType] = useState('');
  const [aSemester, setASemester] = useState('');
  const [aScheme, setAScheme] = useState('');
  const [aStartDate, setAStartDate] = useState('');
  const [aDueDate, setADueDate] = useState('');
  const [aSyllabus, setASyllabus] = useState('');
  const [aTimetable, setATimetable] = useState('');
  const [aPrev, setAPrev] = useState('');
  const [aInstructions, setAInstructions] = useState('');
  const [aSubject, setASubject] = useState('');
  const [aSubjectCode, setASubjectCode] = useState('');
  const [aSchemeNo, setASchemeNo] = useState('');

  const nextSeq = assignments.length + 1;
  const generatedId = aExamType && aSemester && aStartDate ? generateAssessmentId(aExamType, aSemester, aStartDate, nextSeq) : '';

  const openAssign = (facId: number) => {
    const f = faculty.find(x => x.id === facId);
    setAssignFor(facId);
    setASubject(f?.subject || '');
    setASubjectCode(f?.subjectCode || '');
  };

  const submitAssign = () => {
    const f = faculty.find(x => x.id === assignFor);
    if (!f || !generatedId) return;
    addAssignment({
      id: generatedId,
      description: aDescription,
      facultyId: f.id,
      hodId: f.hodId,
      subject: aSubject,
      subjectCode: aSubjectCode,
      examType: aExamType,
      semester: aSemester,
      scheme: aScheme,
      startDate: aStartDate,
      dueDate: aDueDate,
      status: 'Pending',
      assignedDate: new Date().toISOString().split('T')[0],
      instructions: aInstructions ? `${aInstructions}${aSchemeNo ? `\nScheme Ref: ${aSchemeNo}` : ''}` : (aSchemeNo ? `Scheme Ref: ${aSchemeNo}` : undefined),
      syllabusFileName: aSyllabus || undefined,
      prevPaperFileName: aPrev || undefined,
      timetableFileName: aTimetable || undefined,
      assignedBy: 'Dr. Nandishwar',
      assignedByRole: 'controller',
    });
    addNotification({
      userId: f.id, message: `New paper assigned [${generatedId}]: ${aSubject} — Due ${aDueDate}`,
      date: new Date().toISOString().split('T')[0], read: false, type: 'info',
      assessmentId: generatedId, kind: 'assignment', fromName: 'Dr. Nandishwar',
    });
    toast({ title: 'Paper assigned', description: `${generatedId} → ${f.name}. Login ID: ${f.username}` });
    setAssignFor(null);
    setADescription(''); setAExamType(''); setASemester(''); setAScheme(''); setAStartDate(''); setADueDate('');
    setASyllabus(''); setATimetable(''); setAPrev(''); setAInstructions(''); setASchemeNo('');
  };

  const copyCreds = () => {
    if (!credentials) return;
    const text = `QPSet Login\nName: ${credentials.name}\nUsername: ${credentials.username}\nPassword: ${credentials.password}\nPortal: https://qpset.amcec.edu.in`;
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied', description: 'Login details copied — share with faculty' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Faculty Registry</h1>
          <p className="text-sm text-muted-foreground mt-1">Register internal & external paper setters, generate logins, assign exam papers</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Plus className="h-4 w-4 mr-1" /> Register {tab === 'internal' ? 'Internal' : 'External'} Faculty
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Register {tab === 'internal' ? 'In-college (AMCEC)' : 'External / Visiting'} Faculty</DialogTitle>
            </DialogHeader>
            {!credentials ? (
              <div className="space-y-3">
                <div><Label className="text-xs">Full Name *</Label><Input value={name} onChange={e => setName(e.target.value)} className="mt-1" /></div>
                {tab === 'external' && (
                  <div><Label className="text-xs">College / Institute</Label><Input value={college} onChange={e => setCollege(e.target.value)} placeholder="e.g., RV College of Engineering" className="mt-1" /></div>
                )}
                <div className="grid grid-cols-2 gap-3">
                  <div><Label className="text-xs">Email</Label><Input value={email} onChange={e => setEmail(e.target.value)} className="mt-1" /></div>
                  <div><Label className="text-xs">Phone</Label><Input value={phone} onChange={e => setPhone(e.target.value)} className="mt-1" /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label className="text-xs">Subject Expertise</Label><Input value={subject} onChange={e => setSubject(e.target.value)} className="mt-1" /></div>
                  <div><Label className="text-xs">Subject Code</Label><Input value={subjectCode} onChange={e => setSubjectCode(e.target.value)} className="mt-1" /></div>
                </div>
                <div><Label className="text-xs">Qualification</Label><Input value={qualification} onChange={e => setQualification(e.target.value)} className="mt-1" /></div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                  <Button onClick={handleRegister} className="bg-primary text-primary-foreground"><KeyRound className="h-4 w-4 mr-1" /> Create Login</Button>
                </DialogFooter>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg border border-success/40 bg-success/5 p-4">
                  <div className="flex items-center gap-2 mb-3 text-success font-semibold text-sm"><CheckCircle2 className="h-4 w-4" /> Login created — share with faculty</div>
                  <div className="font-mono text-sm space-y-1 bg-card p-3 rounded">
                    <div><span className="text-muted-foreground">Name:</span> {credentials.name}</div>
                    <div><span className="text-muted-foreground">Username:</span> <span className="font-bold">{credentials.username}</span></div>
                    <div><span className="text-muted-foreground">Password:</span> <span className="font-bold">{credentials.password}</span></div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={copyCreds}><Copy className="h-4 w-4 mr-1" /> Copy</Button>
                  <Button onClick={() => { setCredentials(null); setOpen(false); }}>Done</Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as 'internal' | 'external')}>
        <TabsList>
          <TabsTrigger value="internal" className="gap-2"><GraduationCap className="h-4 w-4" /> In-College Faculty (AMCEC)</TabsTrigger>
          <TabsTrigger value="external" className="gap-2"><Building2 className="h-4 w-4" /> External / Visiting Faculty</TabsTrigger>
        </TabsList>

        {(['internal', 'external'] as const).map(kind => (
          <TabsContent key={kind} value={kind} className="space-y-4 mt-4">
            <div className="bg-card rounded-xl border overflow-hidden">
              <div className="p-4 border-b flex items-center justify-between bg-muted/20">
                <h2 className="font-serif text-base font-semibold">
                  {kind === 'internal' ? 'AMCEC Faculty' : 'External Paper Setters'} ({list.length})
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[1000px]">
                  <thead>
                    <tr className="border-b bg-muted/10">
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Faculty</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Affiliation</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Subject</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Login ID</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Assigned Papers</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map(f => {
                      const fa = assignments.filter(a => a.facultyId === f.id);
                      return (
                        <tr key={f.id} className="border-b hover:bg-muted/10">
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                {f.name.split(' ').slice(-1)[0][0]}
                              </div>
                              <div>
                                <p className="font-medium text-foreground text-sm">{f.name}</p>
                                <p className="text-[10px] text-muted-foreground">{f.email || '—'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 text-xs">
                            <p className="font-medium">{f.college || (kind === 'internal' ? 'AMCEC' : '—')}</p>
                            <p className="text-[10px] text-muted-foreground">{f.qualification || '—'}</p>
                          </td>
                          <td className="p-3 text-xs">
                            <p className="font-medium">{f.subject || '—'}</p>
                            <p className="text-[10px] text-muted-foreground">{f.subjectCode || ''}</p>
                          </td>
                          <td className="p-3">
                            <div className="font-mono text-xs bg-muted/40 px-2 py-1 rounded inline-flex items-center gap-1">
                              <UserIcon className="h-3 w-3" /> {f.username}
                            </div>
                          </td>
                          <td className="p-3">
                            {fa.length === 0 ? (
                              <span className="text-[11px] text-muted-foreground italic">No papers yet</span>
                            ) : (
                              <div className="flex flex-col gap-1">
                                {fa.slice(0, 2).map(a => (
                                  <div key={a.id} className="flex items-center gap-1.5">
                                    <AssessmentBadge id={a.id} />
                                    <StatusBadge status={a.status} />
                                  </div>
                                ))}
                                {fa.length > 2 && <span className="text-[10px] text-muted-foreground">+{fa.length - 2} more</span>}
                              </div>
                            )}
                          </td>
                          <td className="p-3">
                            <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => openAssign(f.id)}>
                              <ClipboardList className="h-3.5 w-3.5 mr-1" /> Assign Paper
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                    {list.length === 0 && (
                      <tr><td colSpan={6} className="p-6 text-center text-sm text-muted-foreground">No {kind} faculty yet. Click "Register" to add one.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Assign paper dialog */}
      <Dialog open={assignFor !== null} onOpenChange={(o) => !o && setAssignFor(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Assign Question Paper · {faculty.find(f => f.id === assignFor)?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg bg-muted/30 p-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Auto-generated Assessment ID</span>
              {generatedId ? <AssessmentBadge id={generatedId} size="md" /> : <span className="text-xs italic text-muted-foreground">Fill exam type, semester & start date</span>}
            </div>
            <div><Label className="text-xs">Description</Label><Textarea value={aDescription} onChange={e => setADescription(e.target.value)} rows={2} className="mt-1" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs">Subject</Label><Input value={aSubject} onChange={e => setASubject(e.target.value)} className="mt-1" /></div>
              <div><Label className="text-xs">Subject Code</Label><Input value={aSubjectCode} onChange={e => setASubjectCode(e.target.value)} className="mt-1" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">Exam Type</Label>
                <Select value={aExamType} onValueChange={setAExamType}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>{EXAM_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Semester</Label>
                <Select value={aSemester} onValueChange={setASemester}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {[1,2,3,4,5,6,7,8].map(s => (
                      <SelectItem key={s} value={`${s}${['st','nd','rd'][s-1]||'th'} Semester`}>{s}{['st','nd','rd'][s-1]||'th'} Semester</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label className="text-xs">Scheme Year</Label>
                <Select value={aScheme} onValueChange={setAScheme}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2021 Scheme">2021 Scheme</SelectItem>
                    <SelectItem value="2022 Scheme">2022 Scheme</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label className="text-xs">Scheme No.</Label><Input value={aSchemeNo} onChange={e => setASchemeNo(e.target.value)} placeholder="e.g., SCH-2026-12" className="mt-1" /></div>
              <div><Label className="text-xs">Start Date</Label><Input type="date" value={aStartDate} onChange={e => setAStartDate(e.target.value)} className="mt-1" /></div>
            </div>
            <div><Label className="text-xs">Due Date</Label><Input type="date" value={aDueDate} onChange={e => setADueDate(e.target.value)} className="mt-1" /></div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Syllabus</Label>
                <Input type="file" accept=".pdf" onChange={e => setASyllabus(e.target.files?.[0]?.name || '')} className="mt-1" />
                {aSyllabus && <p className="text-xs text-success mt-1 flex items-center gap-1"><FileText className="h-3 w-3" /> {aSyllabus}</p>}
              </div>
              <div>
                <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Previous Paper</Label>
                <Input type="file" accept=".pdf" onChange={e => setAPrev(e.target.files?.[0]?.name || '')} className="mt-1" />
                {aPrev && <p className="text-xs text-success mt-1 flex items-center gap-1"><FileText className="h-3 w-3" /> {aPrev}</p>}
              </div>
              <div>
                <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Timetable</Label>
                <Input type="file" accept=".pdf,image/*" onChange={e => setATimetable(e.target.files?.[0]?.name || '')} className="mt-1" />
                {aTimetable && <p className="text-xs text-success mt-1 flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> {aTimetable}</p>}
              </div>
            </div>
            <div><Label className="text-xs">Instructions</Label><Textarea value={aInstructions} onChange={e => setAInstructions(e.target.value)} rows={2} className="mt-1" /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignFor(null)}>Cancel</Button>
            <Button onClick={submitAssign} disabled={!generatedId || !aDueDate} className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Send className="h-4 w-4 mr-1" /> Assign & Notify Faculty
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
