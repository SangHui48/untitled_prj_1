import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import WorkersPage from "./pages/workers/WorkersPage";
import WorkerFormPage from "./pages/workers/WorkerFormPage";
import WorkerDetailPage from "./pages/workers/WorkerDetailPage";
import SitesPage from "./pages/sites/SitesPage";
import SiteFormPage from "./pages/sites/SiteFormPage";
import SiteDetailPage from "./pages/sites/SiteDetailPage";
import AttendancePage from "./pages/attendance/AttendancePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Dashboard */}
          <Route path="/" element={<Index />} />
          
          {/* Workers */}
          <Route path="/workers" element={<WorkersPage />} />
          <Route path="/workers/new" element={<WorkerFormPage />} />
          <Route path="/workers/:id" element={<WorkerDetailPage />} />
          <Route path="/workers/:id/edit" element={<WorkerFormPage />} />
          
          {/* Sites */}
          <Route path="/sites" element={<SitesPage />} />
          <Route path="/sites/new" element={<SiteFormPage />} />
          <Route path="/sites/:id" element={<SiteDetailPage />} />
          <Route path="/sites/:id/edit" element={<SiteFormPage />} />
          
          {/* Attendance */}
          <Route path="/attendance" element={<AttendancePage />} />
          
          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
