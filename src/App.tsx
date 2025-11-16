import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Learn from "./pages/Learn";
import Create from "./pages/Create";
import Community from "./pages/Community";
import Reviews from "./pages/Reviews";
import Privacy from "./pages/Privacy";
import Subscribe from "./pages/Subscribe";
import NotFound from "./pages/NotFound";
import SaharaChatbot from "./components/SaharaChatbot";
import { AuthProvider } from "./contexts/AuthContext";
import { SubscriptionProvider } from "./contexts/SubscriptionContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <SubscriptionProvider>
            <div className="min-h-screen flex flex-col">
              <Navigation />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="/create" element={<Create />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/reviews" element={<Reviews />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/subscribe" element={<Subscribe />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <SaharaChatbot />
            </div>
          </SubscriptionProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
