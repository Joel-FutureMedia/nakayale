import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import AboutPage from "./pages/About";
import ModelStaffPage from "./pages/ModelStaff";
import ImpactPage from "./pages/Impact";
import AlumniPage from "./pages/Alumni";
import PartnerPage from "./pages/Partner";
import BlogPage from "./pages/Blog";
import AdmissionsPage from "./pages/Admissions";
import ContactPage from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/model-staff" element={<ModelStaffPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/partner" element={<PartnerPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
