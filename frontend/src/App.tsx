import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "@/contexts/UserContext";
import ScrollToTop from "@/components/ScrollToTop";
import LandingScreen from "./pages/LandingScreen";
import Login from "./pages/Login";
import ParentSignup from "./pages/ParentSignup";
import ParentVerify from "./pages/ParentVerify";
import ParentAccount from "./pages/ParentAccount";
import AddChild from "./pages/AddChild";
import ParentChat from "./pages/ParentChat";
import HQPreview from "./pages/HQPreview";
import Paywall from "./pages/Paywall";
import FamilyHQ from "./pages/FamilyHQ";
import InviteStudent from "./pages/InviteStudent";
import StudentJoin from "./pages/StudentJoin";
import StudentSignup from "./pages/StudentSignup";
import StudentVerify from "./pages/StudentVerify";
import StudentChat from "./pages/StudentChat";
import GeneralChat from "./pages/GeneralChat";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <UserProvider>
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<LandingScreen />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<ParentSignup />} />
            <Route path="/verify" element={<ParentVerify />} />
            <Route path="/account" element={<ParentAccount />} />
            <Route path="/add-child" element={<AddChild />} />
            <Route path="/chat" element={<ParentChat />} />
            <Route path="/hq-preview" element={<HQPreview />} />
            <Route path="/paywall" element={<Paywall />} />
            <Route path="/hq" element={<FamilyHQ />} />
            <Route path="/invite-student" element={<InviteStudent />} />
            <Route path="/student/join" element={<StudentJoin />} />
            <Route path="/student/signup" element={<StudentSignup />} />
            <Route path="/student/verify" element={<StudentVerify />} />
            <Route path="/student/chat" element={<StudentChat />} />
            <Route path="/general-chat" element={<GeneralChat />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;