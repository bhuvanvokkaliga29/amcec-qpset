import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Shield, GraduationCap, Lock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import amcecLogo from '@/assets/amcec-logo.png';
import controllerPhoto from '@/assets/controller-photo.jpg';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'controller' | 'faculty'>('faculty');
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(username, password, role);
    if (success) {
      toast({ title: 'Login Successful', description: `Welcome to QPSet!` });
      navigate(role === 'controller' ? '/controller/dashboard' : '/faculty/dashboard');
    } else {
      toast({ title: 'Login Failed', description: 'Invalid credentials or role mismatch.', variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden flex-col items-center justify-center p-12">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="absolute top-10 left-10 w-64 h-64 border border-accent rounded-full" />
          <div className="absolute bottom-20 right-10 w-96 h-96 border border-accent rounded-full" />
          <div className="absolute top-1/2 left-1/2 w-48 h-48 border border-accent/50 rotate-45" />
        </div>

        <div className="relative z-10 text-center max-w-md">
          <img src={amcecLogo} alt="AMCEC Logo" className="h-24 w-24 object-contain mx-auto mb-6" />
          <h1 className="font-serif text-3xl font-bold text-primary-foreground mb-2">QPSet</h1>
          <p className="text-primary-foreground/80 text-lg mb-1">Question Paper Management System</p>
          <div className="w-16 h-0.5 bg-accent mx-auto my-4" />
          <p className="text-primary-foreground/60 text-sm">AMC Engineering College, Bengaluru</p>
          <p className="text-primary-foreground/50 text-xs mt-1">Department of CSE (AI & ML)</p>
          <p className="text-primary-foreground/40 text-xs mt-1">Affiliated to VTU | Autonomous Institution</p>

          {/* Controller info card */}
          <div className="mt-10 bg-primary-foreground/[0.06] backdrop-blur rounded-xl p-5 border border-primary-foreground/10">
            <img src={controllerPhoto} alt="Dr. Nandeeswar S B" className="h-20 w-20 rounded-full object-cover mx-auto mb-3 border-2 border-accent" />
            <p className="text-primary-foreground font-semibold text-sm">Dr. Nandeeswar S B</p>
            <p className="text-primary-foreground/60 text-xs">Controller of Examinations</p>
            <p className="text-primary-foreground/40 text-[10px] mt-1">AMC Engineering College</p>
          </div>
        </div>

        <p className="absolute bottom-4 text-primary-foreground/30 text-[10px]">
          © 2025 AMCEC | QPSet v1.0
        </p>
      </div>

      {/* Right panel - login form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <img src={amcecLogo} alt="AMCEC Logo" className="h-16 w-16 object-contain mx-auto mb-3" />
            <h1 className="font-serif text-2xl font-bold text-foreground">QPSet</h1>
            <p className="text-sm text-muted-foreground">Question Paper Management System</p>
          </div>

          <div className="mb-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">Welcome back</h2>
            <p className="text-muted-foreground text-sm mt-1">Sign in to your account to continue</p>
          </div>

          {/* Role toggle */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setRole('controller')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                role === 'controller'
                  ? 'border-accent bg-accent/5 shadow-sm'
                  : 'border-border hover:border-muted-foreground/30'
              }`}
            >
              <Shield className={`w-6 h-6 ${role === 'controller' ? 'text-accent' : 'text-muted-foreground'}`} />
              <span className={`text-sm font-medium ${role === 'controller' ? 'text-foreground' : 'text-muted-foreground'}`}>Controller</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('faculty')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                role === 'faculty'
                  ? 'border-accent bg-accent/5 shadow-sm'
                  : 'border-border hover:border-muted-foreground/30'
              }`}
            >
              <GraduationCap className={`w-6 h-6 ${role === 'faculty' ? 'text-accent' : 'text-muted-foreground'}`} />
              <span className={`text-sm font-medium ${role === 'faculty' ? 'text-foreground' : 'text-muted-foreground'}`}>Faculty</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="username" className="text-sm font-medium">Employee ID / Username</Label>
              <div className="relative mt-1.5">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="username" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your username" className="pl-10 h-11" required />
              </div>
            </div>
            <div>
              <Label htmlFor="password" className="text-sm font-medium">Password</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="pl-10 h-11" required />
              </div>
            </div>
            <Button type="submit" className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-sm">
              Sign In
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-8">
            © 2025 AMCEC | CSE (AI & ML) Department | QPSet v1.0
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
