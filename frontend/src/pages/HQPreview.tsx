import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Lock, Lightbulb, Calendar, Sparkles, Brain, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { insiderTips } from "@/data/insiderTips";

const HQPreview = () => {
  const navigate = useNavigate();
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % insiderTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Personalized Family HQ</h2>
          <p className="text-gray-600 text-lg mb-6">Your command center for junior year</p>
          
          {/* First CTA Button */}
          <Button
            size="lg"
            className="w-full max-w-md h-14 text-base font-bold bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full shadow-lg"
            onClick={() => navigate('/paywall')}
          >
            Unlock Your Family HQ + Invite Your Student
          </Button>
        </div>

        {/* Modules Grid */}
        <div className="space-y-6 mb-8">
          {/* Secret Formula - Locked */}
          <Card className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-gray-200 p-6 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-5 h-5 text-[#E91E8C]" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-gray-900">Secret Formula</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Your student's personalized monthly plan — built around their strengths, goals, and timeline.
              </p>
            </div>
            
            {/* Light frosted overlay */}
            <div className="absolute inset-0 bg-white/45 backdrop-blur-[1px] pointer-events-none z-20"></div>
            
            {/* Single lock icon */}
            <div className="absolute top-4 right-4 z-30">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                <Lock className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
              </div>
            </div>
          </Card>

          {/* College Match Maker - Locked */}
          <Card className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-gray-200 p-6 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <Sparkles className="w-5 h-5 text-[#E91E8C]" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-gray-900">College Match Maker</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Best-fit colleges matched to your student's vibe, academics, and long-term direction.
              </p>
            </div>
            
            {/* Light frosted overlay */}
            <div className="absolute inset-0 bg-white/45 backdrop-blur-[1px] pointer-events-none z-20"></div>
            
            {/* Single lock icon */}
            <div className="absolute top-4 right-4 z-30">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                <Lock className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
              </div>
            </div>
          </Card>

          {/* Soul Scan - Locked */}
          <Card className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-gray-200 p-6 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-5 h-5 text-[#E91E8C]" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-gray-900">Soul Scan</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Instant read on your student's personality, interests, and strengths — translated into real college options.
              </p>
            </div>
            
            {/* Light frosted overlay */}
            <div className="absolute inset-0 bg-white/45 backdrop-blur-[1px] pointer-events-none z-20"></div>
            
            {/* Single lock icon */}
            <div className="absolute top-4 right-4 z-30">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                <Lock className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
              </div>
            </div>
          </Card>

          {/* Progress Pulse - Locked */}
          <Card className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-gray-200 p-6 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <BarChart3 className="w-5 h-5 text-[#E91E8C]" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-gray-900">Progress Pulse</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Where your student stands vs. peers: progress, milestones, and what families ahead are doing this month.
              </p>
            </div>
            
            {/* Light frosted overlay */}
            <div className="absolute inset-0 bg-white/45 backdrop-blur-[1px] pointer-events-none z-20"></div>
            
            {/* Single lock icon */}
            <div className="absolute top-4 right-4 z-30">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                <Lock className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
              </div>
            </div>
          </Card>

          {/* Insider Tips - Last Module, Unlocked */}
          <Card className="bg-pink-50/80 backdrop-blur-sm rounded-3xl shadow-sm border border-pink-200 p-6">
            <div className="flex items-center gap-3 mb-3">
              <Lightbulb className="w-5 h-5 text-[#E91E8C]" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-gray-900">Insider Tips</h3>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              Admissions strategies personalized to your student's profile — the advice schools never actually give you.
            </p>
            <div className="overflow-hidden">
              <p className="text-sm text-gray-700 font-medium animate-pulse">
                {insiderTips[currentTipIndex]}
              </p>
            </div>
          </Card>
        </div>

        {/* Second CTA Button at Bottom */}
        <div className="text-center">
          <Button
            size="lg"
            className="w-full max-w-md h-14 text-base font-bold bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full shadow-lg"
            onClick={() => navigate('/paywall')}
          >
            Unlock Your Family HQ + Invite Your Student
          </Button>
        </div>
      </div>

      {/* Floating Emma Chat Button - Original Size */}
      <button
        onClick={() => navigate('/chat')}
        className="fixed bottom-6 right-6 z-30 w-[54px] h-[54px] rounded-full shadow-2xl hover:scale-105 transition-transform duration-300 group bg-white/10 backdrop-blur-sm"
        style={{
          boxShadow: '0 8px 32px rgba(233, 30, 140, 0.4), 0 0 0 0 rgba(233, 30, 140, 0.4)',
          animation: 'float 3s ease-in-out infinite, pulse-glow 2s ease-in-out infinite'
        }}
        aria-label="Chat with Emma"
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <img 
            src="/Emma_Icon_Gradient.svg" 
            alt="Emma" 
            className="w-[48px] h-[48px] object-contain"
          />
        </div>
      </button>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 8px 32px rgba(233, 30, 140, 0.4), 0 0 0 0 rgba(233, 30, 140, 0.4);
          }
          50% {
            box-shadow: 0 8px 32px rgba(233, 30, 140, 0.6), 0 0 0 8px rgba(233, 30, 140, 0);
          }
        }
      `}</style>
    </div>
  );
};

export default HQPreview;