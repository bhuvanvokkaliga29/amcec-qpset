import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { AppProvider } from "@/contexts/AppContext";
import StartPage from "@/pages/StartPage";
import LoginPage from "@/pages/LoginPage";
import ControllerLayout from "@/layouts/ControllerLayout";
import FacultyLayout from "@/layouts/FacultyLayout";
import ControllerDashboard from "@/pages/controller/ControllerDashboard";
import AssignPaper from "@/pages/controller/AssignPaper";
import ManageFaculty from "@/pages/controller/ManageFaculty";
import ReviewPapers from "@/pages/controller/ReviewPapers";
import Reports from "@/pages/controller/Reports";
import FacultyDashboard from "@/pages/faculty/FacultyDashboard";
import FacultyAssignments from "@/pages/faculty/FacultyAssignments";
import CreatePaper from "@/pages/faculty/CreatePaper";
import PreviewPaper from "@/pages/faculty/PreviewPaper";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children, requiredRole }: { children: React.ReactNode; requiredRole?: string }) {
  const { isAuthenticated, currentUser } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (requiredRole && currentUser?.role !== requiredRole) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { isAuthenticated, currentUser } = useAuth();

  return (
    <Routes>
      <Route path="/" element={
        isAuthenticated
          ? <Navigate to={currentUser?.role === 'controller' ? '/controller/dashboard' : '/faculty/dashboard'} replace />
          : <StartPage />
      } />
      <Route path="/login" element={
        isAuthenticated
          ? <Navigate to={currentUser?.role === 'controller' ? '/controller/dashboard' : '/faculty/dashboard'} replace />
          : <LoginPage />
      } />

      {/* Controller routes */}
      <Route path="/controller/dashboard" element={<ProtectedRoute requiredRole="controller"><ControllerLayout><ControllerDashboard /></ControllerLayout></ProtectedRoute>} />
      <Route path="/controller/assign" element={<ProtectedRoute requiredRole="controller"><ControllerLayout><AssignPaper /></ControllerLayout></ProtectedRoute>} />
      <Route path="/controller/faculty" element={<ProtectedRoute requiredRole="controller"><ControllerLayout><ManageFaculty /></ControllerLayout></ProtectedRoute>} />
      <Route path="/controller/review" element={<ProtectedRoute requiredRole="controller"><ControllerLayout><ReviewPapers /></ControllerLayout></ProtectedRoute>} />
      <Route path="/controller/reports" element={<ProtectedRoute requiredRole="controller"><ControllerLayout><Reports /></ControllerLayout></ProtectedRoute>} />

      {/* Faculty routes */}
      <Route path="/faculty/dashboard" element={<ProtectedRoute requiredRole="faculty"><FacultyLayout><FacultyDashboard /></FacultyLayout></ProtectedRoute>} />
      <Route path="/faculty/assignments" element={<ProtectedRoute requiredRole="faculty"><FacultyLayout><FacultyAssignments /></FacultyLayout></ProtectedRoute>} />
      <Route path="/faculty/create-paper" element={<ProtectedRoute requiredRole="faculty"><FacultyLayout><CreatePaper /></FacultyLayout></ProtectedRoute>} />
      <Route path="/faculty/preview-paper" element={<ProtectedRoute requiredRole="faculty"><FacultyLayout><PreviewPaper /></FacultyLayout></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <AuthProvider>
        <AppProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AppProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
