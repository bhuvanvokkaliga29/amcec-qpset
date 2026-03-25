import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { sampleModules, ModuleData, QuestionItem } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Bot, CheckCircle, AlertTriangle, Lightbulb, Save } from 'lucide-react';

const bloomsLevels = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'];
const bloomsLabels: Record<string, string> = { L1: 'Remember', L2: 'Understand', L3: 'Apply', L4: 'Analyze', L5: 'Evaluate', L6: 'Create' };
const coOptions = ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'];

const getDifficulty = (level: string) => {
  if (['L1', 'L2'].includes(level)) return { label: 'Easy', color: 'bg-success/15 text-success', emoji: '🟢' };
  if (['L3', 'L4'].includes(level)) return { label: 'Medium', color: 'bg-warning/15 text-warning', emoji: '🟡' };
  return { label: 'Hard', color: 'bg-destructive/15 text-destructive', emoji: '🔴' };
};

function QuestionRow({ q, onChange }: { q: QuestionItem; onChange: (updated: QuestionItem) => void }) {
  const diff = getDifficulty(q.bloomsLevel);
  return (
    <div className="flex flex-col sm:flex-row gap-2 items-start p-3 bg-secondary/30 rounded-lg">
      <Input value={q.text} onChange={e => onChange({ ...q, text: e.target.value })} className="flex-1 text-sm" placeholder="Enter question..." />
      <Select value={q.bloomsLevel} onValueChange={v => onChange({ ...q, bloomsLevel: v })}>
        <SelectTrigger className="w-24 text-xs"><SelectValue /></SelectTrigger>
        <SelectContent>{bloomsLevels.map(l => <SelectItem key={l} value={l}>{l} ({bloomsLabels[l]})</SelectItem>)}</SelectContent>
      </Select>
      <Select value={q.coMapping} onValueChange={v => onChange({ ...q, coMapping: v })}>
        <SelectTrigger className="w-20 text-xs"><SelectValue /></SelectTrigger>
        <SelectContent>{coOptions.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
      </Select>
      <span className={`text-xs px-2 py-1 rounded ${diff.color} whitespace-nowrap`}>{diff.emoji} {diff.label}</span>
      <Input type="number" value={q.marks} onChange={e => onChange({ ...q, marks: Number(e.target.value) })} className="w-16 text-xs text-center" />
    </div>
  );
}

export default function CreatePaper() {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const { toast } = useToast();
  const [modules, setModules] = useState<ModuleData[]>(sampleModules);

  if (!currentUser) return null;

  const updateQuestion = (moduleId: number, qKey: string, updated: QuestionItem) => {
    setModules(prev => prev.map(m => m.id === moduleId ? { ...m, questions: { ...m.questions, [qKey]: updated } } : m));
  };

  const allQuestions = modules.flatMap(m => [m.questions.q1a, m.questions.q1b, m.questions.q2a, m.questions.q2b]);
  const easy = allQuestions.filter(q => ['L1', 'L2'].includes(q.bloomsLevel)).length;
  const medium = allQuestions.filter(q => ['L3', 'L4'].includes(q.bloomsLevel)).length;
  const hard = allQuestions.filter(q => ['L5', 'L6'].includes(q.bloomsLevel)).length;
  const total = allQuestions.length;
  const easyPct = Math.round((easy / total) * 100);
  const mediumPct = Math.round((medium / total) * 100);
  const hardPct = Math.round((hard / total) * 100);

  const coData = coOptions.map(co => ({ name: co, count: allQuestions.filter(q => q.coMapping === co).length }));

  const handleSubmit = () => {
    addNotification({ userId: 1, message: `${currentUser.name} has submitted the ${currentUser.subject} question paper.`, date: new Date().toISOString().split('T')[0], read: false });
    toast({ title: 'Paper Submitted!', description: 'Your question paper has been submitted to the Controller for review.' });
  };

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-foreground mb-6">Create Question Paper</h1>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left — Paper Editor */}
        <div className="xl:col-span-2 space-y-4">
          {/* Paper header */}
          <div className="bg-card border rounded-lg p-5 text-center">
            <p className="font-serif text-lg font-bold">AMC Engineering College, Bengaluru</p>
            <p className="text-sm text-muted-foreground">Department of CSE (AI & ML)</p>
            <p className="text-sm font-medium mt-1">End Semester Examination — 3rd Semester — 2024-25</p>
            <div className="flex justify-between text-sm mt-2 px-8">
              <span>Subject: <strong>{currentUser.subject}</strong></span>
              <span>Code: <strong>{currentUser.subjectCode}</strong></span>
            </div>
            <div className="flex justify-between text-sm px-8">
              <span>Max Marks: <strong>100</strong></span>
              <span>Time: <strong>3 Hours</strong></span>
            </div>
          </div>

          {/* Module sections */}
          {modules.map(m => (
            <div key={m.id} className="bg-card border rounded-lg p-5">
              <h3 className="font-serif text-base font-bold mb-3 text-primary">MODULE {m.id} — {m.title}</h3>
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Q.{m.id * 2 - 1}a)</p>
                <QuestionRow q={m.questions.q1a} onChange={q => updateQuestion(m.id, 'q1a', q)} />
                <p className="text-xs font-medium text-muted-foreground">Q.{m.id * 2 - 1}b)</p>
                <QuestionRow q={m.questions.q1b} onChange={q => updateQuestion(m.id, 'q1b', q)} />

                <div className="text-center py-2">
                  <span className="text-xs font-bold text-muted-foreground bg-secondary px-4 py-1 rounded-full">— OR —</span>
                </div>

                <p className="text-xs font-medium text-muted-foreground">Q.{m.id * 2}a)</p>
                <QuestionRow q={m.questions.q2a} onChange={q => updateQuestion(m.id, 'q2a', q)} />
                <p className="text-xs font-medium text-muted-foreground">Q.{m.id * 2}b)</p>
                <QuestionRow q={m.questions.q2b} onChange={q => updateQuestion(m.id, 'q2b', q)} />
              </div>
            </div>
          ))}

          {/* Weightage Summary */}
          <div className="bg-card border rounded-lg p-5">
            <h3 className="font-serif text-base font-bold mb-3">Difficulty Weightage</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-success">{easyPct}%</div>
                <p className="text-xs text-muted-foreground">Easy (L1+L2)</p>
                <p className={`text-xs font-medium ${Math.abs(easyPct - 35) <= 10 ? 'text-success' : 'text-destructive'}`}>Target: 35%</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">{mediumPct}%</div>
                <p className="text-xs text-muted-foreground">Medium (L3+L4)</p>
                <p className={`text-xs font-medium ${Math.abs(mediumPct - 40) <= 10 ? 'text-success' : 'text-destructive'}`}>Target: 40%</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-destructive">{hardPct}%</div>
                <p className="text-xs text-muted-foreground">Hard (L5+L6)</p>
                <p className={`text-xs font-medium ${Math.abs(hardPct - 25) <= 10 ? 'text-success' : 'text-destructive'}`}>Target: 25%</p>
              </div>
            </div>
            <div className="flex gap-1 mt-3 h-4 rounded overflow-hidden">
              <div className="bg-success" style={{ width: `${easyPct}%` }} />
              <div className="bg-warning" style={{ width: `${mediumPct}%` }} />
              <div className="bg-destructive" style={{ width: `${hardPct}%` }} />
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => toast({ title: 'Draft Saved', description: 'Your paper draft has been saved.' })}>
              <Save className="h-4 w-4 mr-1" /> Save Draft
            </Button>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" onClick={handleSubmit}>
              Submit to Controller
            </Button>
          </div>
        </div>

        {/* Right — AI Panel */}
        <div className="space-y-4">
          <div className="bg-card border rounded-lg p-5">
            <h3 className="font-serif text-base font-bold mb-3 flex items-center gap-2">
              <Bot className="h-5 w-5 text-accent" /> AI Paper Analysis
            </h3>

            <div className="space-y-3">
              <div className="border rounded-lg p-3 bg-success/5 border-success/20">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span className="text-xs font-medium text-success">Suggestion 1</span>
                </div>
                <p className="text-xs text-foreground">Consider replacing Q3b with an application-level (L3) question on Binary Trees to balance difficulty.</p>
                <p className="text-xs text-muted-foreground mt-1">Weightage Impact: +5% Medium</p>
              </div>

              <div className="border rounded-lg p-3 bg-warning/5 border-warning/20">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                  <span className="text-xs font-medium text-warning">Suggestion 2</span>
                </div>
                <p className="text-xs text-foreground">Current paper has {easyPct}% Easy questions. VTU guidelines recommend max 35% Easy.</p>
              </div>

              <div className="border rounded-lg p-3 bg-accent/5 border-accent/20">
                <div className="flex items-center gap-2 mb-1">
                  <Lightbulb className="h-4 w-4 text-accent" />
                  <span className="text-xs font-medium text-accent">Suggestion 3</span>
                </div>
                <p className="text-xs text-foreground">Previous year 2023 paper had similar Q2a. Consider a different question to avoid repetition.</p>
              </div>
            </div>
          </div>

          <div className="bg-card border rounded-lg p-5">
            <h3 className="font-serif text-sm font-bold mb-3">CO Coverage</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={coData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(38, 78%, 52%)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
