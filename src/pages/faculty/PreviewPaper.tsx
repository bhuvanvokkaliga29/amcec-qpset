import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { sampleModules } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight, Eye, ShieldAlert } from 'lucide-react';

export default function PreviewPaper() {
  const { currentUser } = useAuth();
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  if (!currentUser) return null;

  // Show 2 modules per page
  const pages: typeof sampleModules[] = [];
  for (let i = 0; i < sampleModules.length; i += 2) {
    pages.push(sampleModules.slice(i, i + 2));
  }

  const handleContextMenu = (e: React.MouseEvent) => e.preventDefault();

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-foreground mb-6">Secure Paper Preview</h1>

      <div className="bg-card border rounded-lg p-6 text-center max-w-lg mx-auto">
        <Eye className="h-12 w-12 text-accent mx-auto mb-3" />
        <h2 className="font-serif text-lg font-bold mb-2">Preview Question Paper</h2>
        <p className="text-sm text-muted-foreground mb-4">
          View your question paper in a secure, restricted preview mode. Screenshots and distribution are strictly prohibited.
        </p>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
              Open Secure Preview
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden" onContextMenu={handleContextMenu}>
            <DialogHeader>
              <DialogTitle className="font-serif">Secure Paper Preview</DialogTitle>
            </DialogHeader>

            {/* Security warning */}
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-destructive shrink-0" />
              <p className="text-xs text-destructive font-medium">⚠️ Screenshot or distribution of this paper is strictly prohibited.</p>
            </div>

            {/* Paper preview with watermark */}
            <div className="relative border rounded-lg p-6 bg-white overflow-y-auto max-h-[55vh] select-none" style={{ userSelect: 'none', WebkitUserSelect: 'none' }}>
              {/* Watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                <p className="text-4xl font-bold text-foreground/[0.06] rotate-[-45deg] whitespace-nowrap">
                  CONFIDENTIAL — AMCEC — {currentUser.name}
                </p>
              </div>

              {/* Paper header */}
              <div className="text-center mb-4 relative z-0">
                <p className="font-serif text-base font-bold">AMC Engineering College, Bengaluru</p>
                <p className="text-xs text-muted-foreground">Department of CSE (AI & ML)</p>
                <p className="text-xs font-medium mt-1">End Semester Examination — 3rd Semester — 2024-25</p>
                <div className="flex justify-between text-xs mt-2 px-4">
                  <span>Subject: <strong>{currentUser.subject}</strong></span>
                  <span>Code: <strong>{currentUser.subjectCode}</strong></span>
                </div>
                <div className="flex justify-between text-xs px-4">
                  <span>Max Marks: <strong>100</strong></span>
                  <span>Time: <strong>3 Hours</strong></span>
                </div>
                <hr className="mt-2" />
              </div>

              {/* Questions for current page */}
              {pages[page]?.map(m => (
                <div key={m.id} className="mb-5 relative z-0">
                  <p className="text-sm font-bold mb-2 text-primary">MODULE {m.id} — {m.title}</p>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <p>Q.{m.id * 2 - 1} a) {m.questions.q1a.text}</p>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">[{m.questions.q1a.marks}M]</span>
                    </div>
                    <div className="flex justify-between">
                      <p className="pl-6">b) {m.questions.q1b.text}</p>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">[{m.questions.q1b.marks}M]</span>
                    </div>
                    <p className="text-center text-xs font-bold text-muted-foreground py-1">OR</p>
                    <div className="flex justify-between">
                      <p>Q.{m.id * 2} a) {m.questions.q2a.text}</p>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">[{m.questions.q2a.marks}M]</span>
                    </div>
                    <div className="flex justify-between">
                      <p className="pl-6">b) {m.questions.q2b.text}</p>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">[{m.questions.q2b.marks}M]</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center pt-2">
              <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
                <ChevronLeft className="h-4 w-4 mr-1" /> Previous
              </Button>
              <span className="text-xs text-muted-foreground">Page {page + 1} of {pages.length}</span>
              <Button variant="outline" size="sm" disabled={page >= pages.length - 1} onClick={() => setPage(p => p + 1)}>
                Next <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
