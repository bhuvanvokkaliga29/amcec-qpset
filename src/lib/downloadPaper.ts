import { Assignment } from '@/data/mockData';

export function downloadPaperDocx(a: Assignment, facultyName: string) {
  const html = `<!doctype html>
<html><head><meta charset="utf-8" /><title>${a.id}</title>
<style>
  body { font-family: 'Times New Roman', serif; padding: 60px; max-width: 800px; margin: 0 auto; }
  .header { text-align: center; border-bottom: 2px solid #1A2B4A; padding-bottom: 12px; margin-bottom: 18px; }
  .id { display: inline-block; background:#E8A020;color:#1A2B4A;padding:3px 10px;border-radius:14px;font-family:monospace;font-weight:700;font-size:12px;}
  table { width:100%; border-collapse: collapse; margin-top: 8px; }
  th, td { border: 1px solid #444; padding: 6px 10px; font-size: 13px; }
  .meta { display:grid; grid-template-columns: 1fr 1fr; gap: 4px 18px; margin: 14px 0; font-size: 13px; }
  h2 { margin: 8px 0 4px; font-size: 16px; }
  .q { margin: 6px 0 6px 18px; font-size: 13px; }
  .module { margin-top: 14px; }
  .or { text-align: center; font-weight: bold; margin: 6px 0; }
</style></head>
<body onload="window.print()">
  <div class="header">
    <h2 style="margin:0">AMC ENGINEERING COLLEGE, BENGALURU</h2>
    <p style="margin:4px 0;">Affiliated to VTU · Autonomous Institution</p>
    <p style="margin:4px 0;"><span class="id">${a.id}</span></p>
    <h3 style="margin:6px 0;">${a.examType}</h3>
  </div>
  <div class="meta">
    <div><b>Course:</b> ${a.subject}</div>
    <div><b>Course Code:</b> ${a.subjectCode}</div>
    <div><b>Semester:</b> ${a.semester}</div>
    <div><b>Scheme:</b> ${a.scheme}</div>
    <div><b>Set By:</b> ${facultyName}</div>
    <div><b>Date:</b> ${a.dueDate}</div>
  </div>
  ${a.description ? `<p><i>${a.description}</i></p>` : ''}
  <p><b>Instructions:</b> Answer ALL questions. Each main question carries equal marks.</p>

  <div class="module"><b>MODULE 1</b>
    <p class="q">1. (a) [Question text — auto-included from saved paper]</p>
    <p class="q">    (b) [Question text]</p>
    <p class="or">OR</p>
    <p class="q">2. (a) [Question text]</p>
    <p class="q">    (b) [Question text]</p>
  </div>
  <div class="module"><b>MODULE 2</b>
    <p class="q">3. (a) [Question text]</p>
    <p class="q">    (b) [Question text]</p>
    <p class="or">OR</p>
    <p class="q">4. (a) [Question text]</p>
    <p class="q">    (b) [Question text]</p>
  </div>
  <p style="margin-top:30px;text-align:center;font-size:11px;color:#666;">--- End of Question Paper ---</p>
</body></html>`;
  const safeFac = facultyName.replace(/\s+/g, '');
  const filename = `QP_${a.id}_${a.subjectCode}_${safeFac}.doc`;
  const blob = new Blob([html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
