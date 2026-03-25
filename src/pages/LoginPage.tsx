import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Shield, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import amcecLogo from '@/assets/amcec-logo.png';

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
    <div className="min-h-screen flex items-center justify-center bg-primary relative overflow-hidden">
      {/* Geometric pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 border border-accent/30 rotate-45 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] border border-accent/20 rotate-12 translate-x-1/4 translate-y-1/4" />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 border border-accent/15 -rotate-30" />
        <div className="absolute top-20 right-20 w-40 h-40 border-2 border-accent/20 rotate-45" />
        <div className="absolute bottom-32 left-20 w-56 h-56 border border-accent/10 rotate-[60deg]" />
      </div>

      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-card rounded-lg shadow-2xl p-8">
          {/* Logo section */}
          <div className="text-center mb-6">
            <div className="flex justify-center mb-3">
              <img src={amcecLogo} alt="AMCEC Logo" className="h-20 w-20 object-contain" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-foreground">QPSet</h1>
            <p className="text-sm text-muted-foreground mt-1">Question Paper Management System</p>
            <p className="text-xs text-muted-foreground mt-0.5">AMC Engineering College | CSE (AI & ML) Dept.</p>
          </div>

          {/* Role toggle */}
          <div className="flex rounded-lg border border-border overflow-hidden mb-6">
            <button
              type="button"
              onClick={() => setRole('controller')}
              className={`flex-1 py-2.5 text-sm font-medium transition-colors ${role === 'controller' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
            >
              <Shield className="inline-block w-4 h-4 mr-1.5 -mt-0.5" />
              Controller
            </button>
            <button
              type="button"
              onClick={() => setRole('faculty')}
              className={`flex-1 py-2.5 text-sm font-medium transition-colors ${role === 'faculty' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
            >
              <LogIn className="inline-block w-4 h-4 mr-1.5 -mt-0.5" />
              Faculty
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="username">Employee ID / Username</Label>
              <Input id="username" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your username" className="mt-1" required />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="mt-1" required />
            </div>
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
              Sign In
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            Powered by Trust Builders Team | VTU Autonomous System
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
