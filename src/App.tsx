import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Insights from "./pages/Insights";
import InsightDetail from "./pages/InsightDetail";
import CaseStudies from "./pages/CaseStudies";
import RiskInsurance from "./pages/RiskInsurance";
import FractionalTechnologyOffice from "./pages/FractionalTechnologyOffice";
import IntelligentAutomation from "./pages/IntelligentAutomation";
import AiDevelopment from "./pages/AiDevelopment";
import Admin from "./pages/Admin";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import NpsfdbDemo from "./pages/NpsfdbDemo";
import YahyaPortfolio from "./pages/YahyaPortfolio";
import YahyaBrandAssets from "./pages/YahyaBrandAssets";
import BwmechDashboard from "./pages/BwmechDashboard";
import BwmechForm from "./pages/BwmechForm";
import BwmechReport from "./pages/BwmechReport";
import BwmechProcess from "./pages/BwmechProcess";
import Links from "./pages/Links";
import Logout from "./pages/Logout";
import TabithasHome from "./pages/TabithasHome";
import ContentCalendar from "./pages/ContentCalendar";
import GreenwichDesignStudio from "./pages/GreenwichDesignStudio";
import NJCELCPlatformQuestionnaire from "./pages/NJCELCPlatformQuestionnaire";
import McAryIncQuestionnaire from "./pages/McAryIncQuestionnaire";
import ClientProjectPreview from "./pages/ClientProjectPreview";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ThemeToggle />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<InsightDetail />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/solutions/risk-insurance" element={<RiskInsurance />} />
            <Route path="/solutions/fractional-technology-office" element={<FractionalTechnologyOffice />} />
            <Route path="/solutions/intelligent-automation" element={<IntelligentAutomation />} />
            <Route path="/solutions/ai-development" element={<AiDevelopment />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/portfolio/npsfdb-demo" element={<NpsfdbDemo />} />
            <Route path="/portfolio/yahya" element={<YahyaPortfolio />} />
            <Route path="/portfolio/yahya/brand-assets" element={<YahyaBrandAssets />} />
            <Route
              path="/projects/bwmech/dashboard"
              element={
                <ProtectedRoute>
                  <BwmechDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/bwmech/forms/:slug"
              element={
                <ProtectedRoute>
                  <BwmechForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/bwmech/report"
              element={
                <ProtectedRoute>
                  <BwmechReport />
                </ProtectedRoute>
              }
            />
            <Route path="/projects/bwmech/process" element={<BwmechProcess />} />
            <Route path="/links" element={<Links />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/projects/tabithas-home" element={<TabithasHome />} />
            <Route path="/projects/content-calendar" element={<ContentCalendar />} />
            <Route path="/projects/greenwichdesignstudio" element={<GreenwichDesignStudio />} />
            <Route path="/projects/:slug" element={<ClientProjectPreview />} />
            <Route
              path="/admin" 
              element={
                <ProtectedRoute requireAdmin>
                  <Admin />
                </ProtectedRoute>
              } 
            />
            <Route path="/njcelc-platform-questionnaire" element={<NJCELCPlatformQuestionnaire />} />
            <Route path="/mcary-operations-discovery" element={<McAryIncQuestionnaire />} />
            <Route path="/contractor-modernization-intake" element={<Navigate to="/mcary-operations-discovery" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;