import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, BookOpen, Upload } from 'lucide-react';

export default function RegisterCourses() {
  const { currentUser } = useAuth();
  const { courses, addCourse, deleteCourse } = useApp();
  const { toast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [semester, setSemester] = useState('');
  const [schemeYear, setSchemeYear] = useState('');
  const [credits, setCredits] = useState('3');
  const [examTypes, setExamTypes] = useState<string[]>([]);
  const [bos, setBos] = useState(currentUser?.dept || '');

  if (!currentUser) return null;
  const myCourses = courses.filter(c => c.hodId === currentUser.id);

  const toggleExamType = (type: string) => {
    setExamTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourse({
      courseName, courseCode, semester, schemeYear,
      credits: parseInt(credits), examTypes, bos,
      hodId: currentUser.id,
    });
    toast({ title: 'Course Registered', description: `${courseName} (${courseCode}) added successfully.` });
    setCourseName(''); setCourseCode(''); setSemester(''); setSchemeYear(''); setCredits('3'); setExamTypes([]);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Register Courses</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage courses under your BOS</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Plus className="h-4 w-4 mr-1" /> Add Course
        </Button>
      </div>

      {showForm && (
        <div className="bg-card border rounded-xl p-5">
          <h3 className="font-serif text-base font-semibold mb-4">New Course Registration</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs">Course Name</Label>
                <Input value={courseName} onChange={e => setCourseName(e.target.value)} placeholder="e.g. Data Structures" className="mt-1" required />
              </div>
              <div>
                <Label className="text-xs">Course Code</Label>
                <Input value={courseCode} onChange={e => setCourseCode(e.target.value)} placeholder="e.g. 21CS32" className="mt-1" required />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <Label className="text-xs">Semester</Label>
                <Select value={semester} onValueChange={setSemester}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {[1,2,3,4,5,6,7,8].map(s => (
                      <SelectItem key={s} value={`${s}${['st','nd','rd'][s-1]||'th'} Semester`}>{s}{['st','nd','rd'][s-1]||'th'} Semester</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Scheme Year</Label>
                <Select value={schemeYear} onValueChange={setSchemeYear}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2021 Scheme">2021 Scheme</SelectItem>
                    <SelectItem value="2022 Scheme">2022 Scheme</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Credits</Label>
                <Select value={credits} onValueChange={setCredits}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {[1,2,3,4].map(c => <SelectItem key={c} value={String(c)}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label className="text-xs mb-2 block">Exam Types</Label>
              <div className="flex gap-4">
                {['Internal Assessment (40M)', 'End Semester (100M)'].map(t => (
                  <label key={t} className="flex items-center gap-2 text-sm cursor-pointer">
                    <Checkbox checked={examTypes.includes(t)} onCheckedChange={() => toggleExamType(t)} />
                    {t}
                  </label>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs">BOS (Board of Studies)</Label>
                <Input value={bos} onChange={e => setBos(e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label className="text-xs flex items-center gap-1"><Upload className="h-3 w-3" /> Syllabus (PDF)</Label>
                <Input type="file" accept=".pdf" className="mt-1" />
              </div>
            </div>
            <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground" disabled={!courseName || !courseCode || !semester || !schemeYear || examTypes.length === 0}>
              Register Course
            </Button>
          </form>
        </div>
      )}

      <div className="bg-card border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-secondary/30">
              <th className="text-left p-3 font-medium text-muted-foreground text-xs">Code</th>
              <th className="text-left p-3 font-medium text-muted-foreground text-xs">Course Name</th>
              <th className="text-left p-3 font-medium text-muted-foreground text-xs">Semester</th>
              <th className="text-left p-3 font-medium text-muted-foreground text-xs">Scheme</th>
              <th className="text-left p-3 font-medium text-muted-foreground text-xs">Credits</th>
              <th className="text-left p-3 font-medium text-muted-foreground text-xs">Exam Types</th>
              <th className="text-left p-3 font-medium text-muted-foreground text-xs">Actions</th>
            </tr>
          </thead>
          <tbody>
            {myCourses.map(c => (
              <tr key={c.id} className="border-b last:border-0 hover:bg-secondary/20">
                <td className="p-3 text-xs font-mono font-medium">{c.courseCode}</td>
                <td className="p-3 text-xs font-medium">{c.courseName}</td>
                <td className="p-3 text-xs text-muted-foreground">{c.semester}</td>
                <td className="p-3 text-xs text-muted-foreground">{c.schemeYear}</td>
                <td className="p-3 text-xs text-center">{c.credits}</td>
                <td className="p-3">
                  <div className="flex gap-1 flex-wrap">
                    {c.examTypes.map(t => (
                      <span key={t} className="text-[10px] bg-accent/10 text-accent px-1.5 py-0.5 rounded">{t}</span>
                    ))}
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><Pencil className="h-3 w-3" /></Button>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive" onClick={() => { deleteCourse(c.id); toast({ title: 'Course deleted' }); }}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><BookOpen className="h-3 w-3" /></Button>
                  </div>
                </td>
              </tr>
            ))}
            {myCourses.length === 0 && (
              <tr><td colSpan={7} className="p-6 text-center text-muted-foreground text-sm">No courses registered yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
