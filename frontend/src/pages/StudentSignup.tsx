import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

const StudentSignup = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/student/verify');
  };

  return (
    <div 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #B8479E 0%, #9B4088 25%, #7E3A72 50%, #61345C 75%, #3D2842 100%)'
      }}
    >
      <div className="relative z-10 w-full max-w-md px-6 py-8">
        {/* Emma Icon - Reduced size and tighter spacing */}
        <div className="flex justify-center mb-4">
          <img 
            src="/Emma_Icon_Gradient.svg" 
            alt="Emma" 
            className="w-16 h-16 object-contain"
          />
        </div>

        {/* Header - Tighter spacing, premium typography */}
        <div className="text-center mb-6">
          <h1 className="text-[28px] font-bold text-white mb-1.5 leading-tight tracking-tight">
            Set up your account
          </h1>
          <p className="text-[16px] text-white/85 font-normal">
            Enter your details to continue
          </p>
        </div>

        {/* Form - Compact spacing, refined inputs */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <Input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              required
              className="h-[52px] rounded-xl border border-white/10 text-white placeholder:text-white/50 focus:border-[#F36E81] focus:ring-1 focus:ring-[#F36E81] text-[16px]"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)'
              }}
              placeholder="First name"
            />
          </div>

          <div>
            <Input
              id="lastName"
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              required
              className="h-[52px] rounded-xl border border-white/10 text-white placeholder:text-white/50 focus:border-[#F36E81] focus:ring-1 focus:ring-[#F36E81] text-[16px]"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)'
              }}
              placeholder="Last name"
            />
          </div>

          <div>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              className="h-[52px] rounded-xl border border-white/10 text-white placeholder:text-white/50 focus:border-[#F36E81] focus:ring-1 focus:ring-[#F36E81] text-[16px]"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)'
              }}
              placeholder="Email"
            />
          </div>

          <div>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
              className="h-[52px] rounded-xl border border-white/10 text-white placeholder:text-white/50 focus:border-[#F36E81] focus:ring-1 focus:ring-[#F36E81] text-[16px]"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)'
              }}
              placeholder="Password"
            />
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full h-[52px] text-white rounded-full text-[17px] font-bold transition-all"
              style={{
                background: 'linear-gradient(135deg, #E91E8C 0%, #C01870 100%)',
                boxShadow: '0 4px 16px rgba(233, 30, 140, 0.3)'
              }}
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentSignup;