import { useNavigate } from "react-router-dom";

const LandingScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Background image + gradient overlay */}
      <div className="absolute inset-0">
        {/* Background image - university library reading room */}
        <img
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2128"
          alt="Emma Advisor background"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay - exact colors from screenshot */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(195, 60, 171, 0.93) 0%, rgba(138, 60, 120, 0.90) 45%, rgba(35, 30, 38, 0.96) 100%)'
          }}
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 w-full max-w-sm px-6 pb-10 pt-16 flex flex-col items-center text-center text-white">
        {/* Logo - doubled in size */}
        <img
          src="/Emma_Logo_Gradient.svg"
          alt="Emma Advisor"
          className="h-40 mb-4"
        />

        {/* Tagline */}
        <p className="text-base text-white/95 mb-10 leading-relaxed">
          Clarity and guidance for your child's college prep
        </p>

        {/* Primary CTA */}
        <button
          onClick={() => navigate('/signup')}
          className="w-full rounded-full bg-[#E91E8C] hover:bg-[#D01A7D] active:bg-[#C01870] transition-colors font-bold text-white py-4 mb-5 shadow-lg"
        >
          Sign up for free trial
        </button>

        {/* Log in text */}
        <p className="text-sm text-white/90 mb-12">
          Already have an account?{" "}
          <button 
            onClick={() => navigate('/login')}
            className="underline font-bold hover:text-white transition-colors"
          >
            Log In
          </button>
        </p>

        {/* Footer legal */}
        <p className="text-[11px] leading-snug text-white/60 px-2">
          By creating an account you agree to EmmaAI Terms of Services and Membership Terms and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default LandingScreen;