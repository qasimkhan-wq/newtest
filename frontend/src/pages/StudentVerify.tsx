import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

const StudentVerify = () => {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/student/chat');
  };

  return (
    <div 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #C33CAB 0%, #8A3C78 50%, #231E26 100%)'
      }}
    >
      <div className="relative z-10 w-full max-w-md px-6 py-16">
        {/* Emma Icon */}
        <div className="flex justify-center mb-8">
          <img 
            src="/Emma_Icon_Gradient.svg" 
            alt="Emma" 
            className="w-24 h-24 object-contain"
          />
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-3">
            Verify your email
          </h1>
          <p className="text-base text-white/85">
            Enter the code we sent you
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Input
              id="code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              maxLength={6}
              className="h-12 bg-white/15 border-white/30 text-white placeholder:text-white/50 focus:border-[#F36E81] focus:ring-[#F36E81] rounded-xl text-center text-2xl tracking-widest"
              placeholder="000000"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full h-[52px] text-white rounded-full text-[17px] font-bold transition-all"
              style={{
                background: 'linear-gradient(135deg, #E91E8C 0%, #C01870 100%)',
                boxShadow: '0 4px 16px rgba(233, 30, 140, 0.3)'
              }}
            >
              Verify & Continue
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              className="text-sm text-white/80 hover:text-white transition-colors"
            >
              Resend code
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentVerify;