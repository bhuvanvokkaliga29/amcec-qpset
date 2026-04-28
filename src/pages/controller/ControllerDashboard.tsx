import { useState } from 'react';
import { FileText, Clock, CheckCircle, AlertTriangle, ArrowRight, Users, Eye, MessageSquare, Download } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { AssessmentBadge, getDueDateColor, getDueDateLabel } from '@/components/AssessmentBadge';
import { SuggestionBox } from '@/components/SuggestionBox';
import { useApp } from '@/contexts/AppContext';
import { users } from '@/data/mockData';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { downloadPaperDocx } from '@/lib/downloadPaper';
import controllerPhoto from '@/assets/controller-photo.jpg';

export default function ControllerDashboard() {
  const { assignments, addNotification, addSuggestion } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [openSuggestion, setOpenSuggestion] = useState<string | null>(null);

  const hods = users.filter(u => u.role === 'hod');

  const stats = {
    total: assignments.length,
    pending: assignments.filter(a => a.status === 'Pending').length,
    approved: assignments.filter(a => a.status === 'Approved').length,
    revision: assignments.filter(a => a.status === 'Revision Required').length,
    submitted: assignments.filter(a => a.status === 'Submitted').length,
  };

  const handlePost = (assessmentId: string, facultyId: number, facultyName: string, msg: string) => {
    addSuggestion(assessmentId, 'Dr. Nandishwar', 'controller', msg);
    addNotification({
      userId: facultyId,
      message: msg,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'warning',
      assessmentId,
      kind: 'suggestion',
      fromName: 'Dr. Nandishwar (Controller)',
    });
    toast({ title: 'Suggestion sent', description: `Suggestion sent to ${facultyName} for ${assessmentId}` });
    setOpenSuggestion(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-primary rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={controllerPhoto} alt="Dr. Nandishwar" className="h-14 w-14 rounded-full object-cover border-2 border-accent" />
            <div>
              <p className="text-white/60 text-sm">Welcome back,</p>
              <h1 className="font-serif text-xl font-bold text-white">Dr. Nandishwar</h1>
              <p className="text-white/50 text-xs mt-0.5">Controller of Examinations • AMCEC</p>
            </div>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-white/50 text-xs">Completion Rate</p>
            <p className="text-2xl font-bold text-accent">{stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Assigned" value={stats.total} icon={FileText} />
        <StatCard title="Pending Review" value={stats.pending + stats.submitted} icon={Clock} color="text-warning" />
        <StatCard title="Approved" value={stats.approved} icon={CheckCircle} color="text-success" />
        <StatCard title="Revision Sent" value={stats.revision} icon={AlertTriangle} color="text-destructive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-card rounded-xl border p-5 space-y-3">
          <h2 className="font-serif text-base font-semibold text-foreground">Quick Actions</h2>
          <Button className="w-full justify-between bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => navigate('/controller/assign')}>
            New Assignment <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="w-full justify-between" onClick={() => navigate('/controller/review')}>
            Review Papers <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="w-full justify-between" onClick={() => navigate('/controller/hods')}>
            <span className="flex items-center gap-2"><Users className="h-4 w-4" /> Manage HODs</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="bg-card rounded-xl border p-5">
          <h2 className="font-serif text-base font-semibold text-foreground mb-4">Paper Status Summary</h2>
          <div className="space-y-3">
            {[
              { label: 'Pending', count: stats.pending, color: 'bg-warning' },
              { label: 'Submitted', count: stats.submitted, color: 'bg-accent' },
              { label: 'Approved', count: stats.approved, color: 'bg-success' },
              { label: 'Revision Required', count: stats.revision, color: 'bg-destructive' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                  <span className="text-sm text-foreground">{item.label}</span>
                </div>
                <span className="text-sm font-semibold text-foreground">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-xl border p-5">
          <h2 className="font-serif text-base font-semibold text-foreground mb-3">Department HODs</h2>
          <div className="space-y-3">
            {hods.map(h => {
              const deptSetters = users.filter(u => u.role === 'qpsetter' && u.hodId === h.id);
              const deptAssignments = assignments.filter(a => a.hodId === h.id);
              return (
                <div key={h.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {h.name.split(' ').slice(-1)[0][0]}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground">{h.name}</p>
                      <p className="text-[10px] text-muted-foreground">{h.dept} • {deptSetters.length} setters</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-accent">{deptAssignments.length} papers</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full data table */}
      <div className="bg-card rounded-xl border overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="font-serif text-base font-semibold text-foreground">All Assigned Question Papers</h2>
          <Button variant="ghost" size="sm" className="text-xs text-accent" onClick={() => navigate('/controller/reports')}>
            View Reports <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground text-xs sticky left-0 bg-muted/30 z-10">Assessment ID</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">QP Setter</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Affiliation</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Course</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Due Date</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Status</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(a => {
                const setter = users.find(u => u.id === a.facultyId);
                const hod = users.find(u => u.id === a.hodId);
                const aff = setter?.hodId ? hod?.dept : (hod?.dept || '—');
                const dueColor = getDueDateColor(a.dueDate);
                return (
                  <>
                    <tr key={a.id} className="border-b hover:bg-muted/20 transition-colors">
                      <td className="p-3 sticky left-0 bg-card z-10"><AssessmentBadge id={a.id} /></td>
                      <td className="p-3 text-xs">{setter?.name || <span className="text-muted-foreground italic">Unassigned</span>}</td>
                      <td className="p-3 text-xs text-muted-foreground">{aff || '—'}</td>
                      <td className="p-3 text-xs">
                        <p className="font-medium">{a.subjectCode}</p>
                        <p className="text-[10px] text-muted-foreground">{a.subject}</p>
                      </td>
                      <td className="p-3 text-xs">
                        <span style={{ color: dueColor, fontWeight: 600 }}>{getDueDateLabel(a.dueDate)}</span>
                        <p className="text-[10px] text-muted-foreground">{a.dueDate}</p>
                      </td>
                      <td className="p-3"><StatusBadge status={a.status} /></td>
                      <td className="p-3">
                        <div className="flex items-center gap-1">
                          <Button size="icon" variant="ghost" className="h-7 w-7" title="Preview" onClick={() => navigate('/controller/review')}>
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-7 w-7" title="Suggestion / Review" onClick={() => setOpenSuggestion(openSuggestion === a.id ? null : a.id)}>
                            <MessageSquare className="h-3.5 w-3.5 text-accent" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-7 w-7" title="Download Word" onClick={() => downloadPaperDocx(a, setter?.name || 'Unassigned')}>
                            <Download className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                    {openSuggestion === a.id && (
                      <tr>
                        <td colSpan={7} className="p-3 bg-muted/10">
                          <SuggestionBox
                            toName={setter?.name || 'Faculty'}
                            onCancel={() => setOpenSuggestion(null)}
                            onPost={(msg) => handlePost(a.id, a.facultyId, setter?.name || 'Faculty', msg)}
                          />
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
              {assignments.length === 0 && (
                <tr><td colSpan={7} className="p-6 text-center text-muted-foreground text-sm">No assignments yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
