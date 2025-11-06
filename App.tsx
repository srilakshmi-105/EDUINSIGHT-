import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import StudentDashboard from "./pages/StudentDashboard";
import StudentLeaderboard from "./pages/StudentLeaderboard";
import StudentReports from "./pages/StudentReports";
import FacultyDashboard from "./pages/FacultyDashboard";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "./context/AuthContext";
import StudentSignIn from "./pages/auth/StudentSignIn";
import FacultySignIn from "./pages/auth/FacultySignIn";
import StudentSignUp from "./pages/auth/StudentSignUp";
import FacultySignUp from "./pages/auth/FacultySignUp";
import FacultyReports from "./pages/FacultyReports";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Landing />} />
            {/* Auth */}
            <Route path="/student/sign-in" element={<StudentSignIn />} />
            <Route path="/student/sign-up" element={<StudentSignUp />} />
            <Route path="/faculty/sign-in" element={<FacultySignIn />} />
            <Route path="/faculty/sign-up" element={<FacultySignUp />} />

            {/* Student */}
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/leaderboard" element={<StudentLeaderboard />} />
            <Route path="/student/reports" element={<StudentReports />} />

            {/* Faculty */}
            <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
            <Route path="/faculty/students" element={<FacultyDashboard />} />
            <Route path="/faculty/reports" element={<FacultyReports />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

