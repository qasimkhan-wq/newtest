import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AuthService } from "@/utils";
import { toast } from "sonner";

const ParentSignup = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Clear any old session data when component mounts
  useEffect(() => {
    console.log("ParentSignup: Clearing old session data");
    sessionStorage.removeItem('signup_user_id');
    sessionStorage.removeItem('signup_email');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setIsLoading(true);
    try {
      console.log("ParentSignup: Calling signup API with email:", email);
      // Use email as phone number (backend expects phone)
      const response = await AuthService.signupParentPhone(email);
      console.log("ParentSignup: Signup response:", response);
      toast.success(response.message);
      // Store user_id for the verify step
      sessionStorage.setItem('signup_user_id', response.user_id);
      sessionStorage.setItem('signup_email', email);
      console.log("ParentSignup: Stored user_id:", response.user_id);
      navigate('/verify');
    } catch (error) {
      console.error("ParentSignup: Error:", error);
      toast.error(error instanceof Error ? error.message : 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-50 to-white">
      {/* Back Arrow - Directly on gradient */}
      <div className="px-6 pt-4 pb-2">
        <button
          onClick={() => navigate('/')}
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" strokeWidth={2} />
        </button>
      </div>

      <div className="max-w-md mx-auto px-6 py-8">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img 
            src="/Emma_Icon_Gradient.svg" 
            alt="Emma" 
            className="w-24 h-24 object-contain"
          />
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Create your account
          </h1>
          <p className="text-base text-gray-600">
            Enter your email to get started
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="your@email.com"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full text-base font-bold shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Sending...' : 'Continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ParentSignup;