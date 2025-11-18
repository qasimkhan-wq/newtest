import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Fingerprint, Navigation } from "lucide-react";

const StudentJoin = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #B8479E 0%, #9B4088 25%, #7E3A72 50%, #61345C 75%, #3D2842 100%)'
      }}
    >
      {/* Foreground content */}
      <div className="relative z-10 w-full max-w-lg px-6 py-8 flex flex-col items-center text-center">
        {/* Emma Icon - Reduced size and tighter spacing */}
        <img 
          src="/Emma_Icon_Gradient.svg" 
          alt="Emma Advisor" 
          className="h-16 mb-4 object-contain"
        />

        {/* Headline - Main focal point, clean two-line layout */}
        <h1 className="text-[28px] font-bold text-white mb-2.5 leading-[1.2] tracking-tight">
          Emma Advisor. Built for your future.
        </h1>

        {/* Sub-headline - Tighter spacing, softer color */}
        <p className="text-[17px] font-normal text-white/85 mb-8 leading-[1.4] max-w-md">
          Your family unlocked your access so you can find colleges that actually fit who you are and get a clearer path forward.
        </p>

        {/* Features List - Reduced spacing, refined cards */}
        <div className="w-full max-w-md space-y-4 mb-6">
          <div 
            className="flex items-start gap-3.5 text-left rounded-xl p-4 border border-white/8"
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)'
            }}
          >
            <div 
              className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
              style={{
                background: 'rgba(243, 110, 129, 0.15)',
                backdropFilter: 'blur(4px)'
              }}
            >
              <GraduationCap className="w-[18px] h-[18px] text-[#F36E81]" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <p className="text-[17px] text-white font-semibold mb-1 leading-[1.3]">
                Colleges that match your vibe
              </p>
              <p className="text-[15px] text-white/75 leading-[1.4]">
                Not a random list. Real options where you'll actually belong.
              </p>
            </div>
          </div>

          <div 
            className="flex items-start gap-3.5 text-left rounded-xl p-4 border border-white/8"
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)'
            }}
          >
            <div 
              className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
              style={{
                background: 'rgba(243, 110, 129, 0.15)',
                backdropFilter: 'blur(4px)'
              }}
            >
              <Fingerprint className="w-[18px] h-[18px] text-[#F36E81]" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <p className="text-[17px] text-white font-semibold mb-1 leading-[1.3]">
                Soul Scan: strengths, style, and tips
              </p>
              <p className="text-[15px] text-white/75 leading-[1.4]">
                Spot what sets you apart and uncover paths worth exploring.
              </p>
            </div>
          </div>

          <div 
            className="flex items-start gap-3.5 text-left rounded-xl p-4 border border-white/8"
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)'
            }}
          >
            <div 
              className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
              style={{
                background: 'rgba(243, 110, 129, 0.15)',
                backdropFilter: 'blur(4px)'
              }}
            >
              <Navigation className="w-[18px] h-[18px] text-[#F36E81]" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <p className="text-[17px] text-white font-semibold mb-1 leading-[1.3]">
                A simple, focused start
              </p>
              <p className="text-[15px] text-white/75 leading-[1.4]">
                No stress. No guessing. Just one clear step at a time.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Button - Strong contrast, tighter spacing */}
        <Button
          onClick={() => navigate('/student/signup')}
          className="w-full max-w-md h-[52px] text-white rounded-full text-[17px] font-bold transition-all"
          style={{
            background: 'linear-gradient(135deg, #E91E8C 0%, #C01870 100%)',
            boxShadow: '0 4px 16px rgba(233, 30, 140, 0.3)'
          }}
        >
          Start your plan
        </Button>
      </div>
    </div>
  );
};

export default StudentJoin;