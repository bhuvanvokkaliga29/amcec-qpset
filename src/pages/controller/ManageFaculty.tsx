import { useState } from 'react';
import { users } from '@/data/mockData';
import { useApp } from '@/contexts/AppContext';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Mail, Phone, GraduationCap, Calendar, Award, Eye, BarChart3 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const faculty = users.filter(u => u.role === 'faculty');

export default function ManageFaculty() {
  const { assignments } = useApp();
  const [search, setSearch] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<number | null>(null);
  const [view, setView] = useState<'grid' | 'table'>('grid');

  const filtered = faculty.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.subject?.toLowerCase().includes(search.toLowerCase())
  );

  const selected = faculty.find(f => f.id === selectedFaculty);
  const selectedAssignments = selected ? assignments.filter(a => a.facultyId === selected.id) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Manage Faculty</h1>
          <p className="text-sm text-muted-foreground mt-1">{faculty.length} faculty members in CSE (AI & ML)</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search faculty..." className="pl-9 w-64" />
          </div>
          <div className="flex border rounded-lg overflow-hidden">
            <button onClick={() => setView('grid')} className={`px-3 py-2 text-xs ${view === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground'}`}>Grid</button>
            <button onClick={() => setView('table')} className={`px-3 py-2 text-xs ${view === 'table' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground'}`}>Table</button>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-foreground font-serif">{faculty.length}</p>
          <p className="text-xs text-muted-foreground">Total Faculty</p>
        </div>
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-success font-serif">{assignments.filter(a => a.status === 'Approved').length}</p>
          <p className="text-xs text-muted-foreground">Papers Approved</p>
        </div>
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-warning font-serif">{assignments.filter(a => a.status === 'Pending').length}</p>
          <p className="text-xs text-muted-foreground">Papers Pending</p>
        </div>
        <div className="bg-card border rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-accent font-serif">{assignments.filter(a => a.status === 'Submitted').length}</p>
          <p className="text-xs text-muted-foreground">Awaiting Review</p>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(f => {
            const fAssignments = assignments.filter(a => a.facultyId === f.id);
            const initials = f.name.replace('Prof. ', '').split(' ').map(n => n[0]).join('');
            return (
              <div key={f.id} className="bg-card border rounded-xl p-5 hover:shadow-lg transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary font-bold">
                      {initials}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{f.name}</p>
                      <p className="text-[10px] text-muted-foreground">{f.qualification}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-xs text-muted-foreground mb-4">
                  <p className="flex items-center gap-2"><GraduationCap className="h-3 w-3" /> {f.subject}</p>
                  <p className="flex items-center gap-2"><Award className="h-3 w-3" /> {f.subjectCode} • {f.experience}</p>
                  <p className="flex items-center gap-2"><Mail className="h-3 w-3" /> {f.email}</p>
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <div className="flex gap-1 flex-wrap">
                    {fAssignments.length > 0 ? fAssignments.map(a => (
                      <StatusBadge key={a.id} status={a.status} />
                    )) : <span className="text-xs text-muted-foreground">No assignments</span>}
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => setSelectedFaculty(f.id)}>
                    <Eye className="h-3 w-3 mr-1" /> View
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-card border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-secondary/30">
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Faculty</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Subject</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Code</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Experience</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Assignments</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(f => {
                const fAssignments = assignments.filter(a => a.facultyId === f.id);
                return (
                  <tr key={f.id} className="border-b last:border-0 hover:bg-secondary/20 transition-colors">
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {f.name.split(' ').slice(-1)[0][0]}
                        </div>
                        <div>
                          <span className="font-medium text-xs">{f.name}</span>
                          <p className="text-[10px] text-muted-foreground">{f.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-xs text-muted-foreground">{f.subject}</td>
                    <td className="p-3 text-xs text-muted-foreground">{f.subjectCode}</td>
                    <td className="p-3 text-xs text-muted-foreground">{f.experience}</td>
                    <td className="p-3">
                      <div className="flex gap-1 flex-wrap">
                        {fAssignments.length > 0 ? fAssignments.map(a => (
                          <StatusBadge key={a.id} status={a.status} />
                        )) : <span className="text-xs text-muted-foreground">—</span>}
                      </div>
                    </td>
                    <td className="p-3">
                      <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => setSelectedFaculty(f.id)}>
                        <Eye className="h-3 w-3" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Faculty Detail Modal */}
      <Dialog open={!!selectedFaculty} onOpenChange={() => setSelectedFaculty(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif">Faculty Profile</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary font-bold text-xl">
                  {selected.name.replace('Prof. ', '').split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selected.name}</h3>
                  <p className="text-sm text-muted-foreground">{selected.subject}</p>
                  <p className="text-xs text-muted-foreground">{selected.qualification}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1"><Mail className="h-3 w-3" /> Email</p>
                  <p className="text-xs font-medium">{selected.email}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1"><Phone className="h-3 w-3" /> Phone</p>
                  <p className="text-xs font-medium">{selected.phone}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1"><Award className="h-3 w-3" /> Experience</p>
                  <p className="text-xs font-medium">{selected.experience}</p>
                </div>
                <div className="bg-secondary/30 rounded-lg p-3">
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" /> Joined</p>
                  <p className="text-xs font-medium">{selected.joinDate || 'N/A'}</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-1"><BarChart3 className="h-4 w-4" /> Assignment History</h4>
                {selectedAssignments.length > 0 ? (
                  <div className="space-y-2">
                    {selectedAssignments.map(a => (
                      <div key={a.id} className="flex items-center justify-between bg-secondary/20 rounded-lg p-3">
                        <div>
                          <p className="text-xs font-medium">{a.subject}</p>
                          <p className="text-[10px] text-muted-foreground">{a.examType} • Due: {a.dueDate}</p>
                        </div>
                        <StatusBadge status={a.status} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground text-center p-4">No assignments yet</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
