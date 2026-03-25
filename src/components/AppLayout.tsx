import amcecLogo from '@/assets/amcec-logo.png';

export const AppFooter = () => (
  <footer className="border-t bg-card px-6 py-3 text-center text-xs text-muted-foreground">
    © 2025 AMCEC | CSE (AI & ML) Department | QPSet v1.0 — Trust Builders Team
  </footer>
);

export const AppHeader = ({ children }: { children?: React.ReactNode }) => (
  <header className="h-14 border-b bg-card flex items-center justify-between px-4 shrink-0">
    <div className="flex items-center gap-3">
      {children}
      <img src={amcecLogo} alt="AMCEC" className="h-8 w-8 object-contain" />
      <div className="hidden sm:block">
        <p className="text-sm font-semibold text-foreground leading-tight">AMC Engineering College</p>
        <p className="text-[10px] text-muted-foreground leading-tight">Bengaluru | CSE (AI & ML)</p>
      </div>
    </div>
    <div className="flex items-center gap-2">
      {/* Notifications and user info go here via children */}
    </div>
  </header>
);
